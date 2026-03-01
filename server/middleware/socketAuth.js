const socketAuthMiddleware = (socket, next) => {
  // Extract user ID from handshake auth or query parameters
  const userId = socket.handshake.auth?.userId || socket.handshake.query?.userId;

  if (userId) {
    // Attach userId to the socket for later use
    socket.userId = userId;
    next();
  } else {
    // Allow connection without authentication for now
    // You can make this more strict by calling: next(new Error("Authentication required"));
    next();
  }
};

module.exports = { socketAuthMiddleware };
