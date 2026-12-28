const dns = require('dns');
const mongoose = require('mongoose');

// Reuse one connection across serverless invocations; reconnect if it dropped.
let connecting = null;
let usingPublicDns = false;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!connecting) {
    mongoose.set('bufferCommands', false);
    connecting = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .then((conn) => {
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn.connection;
      })
      .catch((error) => {
        connecting = null; // allow a retry on the next request
        console.error(`MongoDB Connection Error: ${error.message}`);
        // Node reads the OS DNS servers once at startup; if a VPN was switching then,
        // it keeps asking a server that refuses the Atlas SRV lookup. Fall back to
        // public resolvers so the next attempt can succeed without a restart.
        if (!usingPublicDns && /querySrv (ECONNREFUSED|ETIMEOUT|ESERVFAIL)/.test(error.message)) {
          dns.setServers(['8.8.8.8', '1.1.1.1']);
          usingPublicDns = true;
          console.warn('MongoDB: SRV lookup failed on the system DNS, retrying with public DNS (8.8.8.8, 1.1.1.1).');
        }
        throw error;
      });
  }
  return connecting;
};

module.exports = connectDB;
