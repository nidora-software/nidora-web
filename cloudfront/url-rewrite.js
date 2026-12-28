// CloudFront Function (viewer request) for the nidora.dev distribution.
//
// The bucket is a plain S3 origin, so CloudFront only serves exact object keys: a request for
// /woe/privacy returns 403 because the object is /woe/privacy/index.html. This function maps
// directory-style and extensionless URIs onto their index.html, so the pages under public/<dir>/
// are reachable at the clean paths the app links to (/woe/privacy, /woe/terms).
//
// Install once: CloudFront console → Functions → Create (name: url-rewrite, runtime cloudfront-js-2.0),
// paste this file, Publish, then on the distribution's default behaviour associate it as
// "Viewer request". No redeploy of the site is needed afterwards.
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (!uri.includes('.')) {
    request.uri = uri + '/index.html';
  }
  return request;
}
