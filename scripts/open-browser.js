/* eslint-disable */
var http = require("http");
var exec = require("child_process").exec;

var port = Number(process.env.PORT || 3000);
var attempts = 0;

function poll() {
  attempts += 1;
  var req = http.get("http://localhost:" + port + "/api/health", function (res) {
    if (res.statusCode === 200) {
      exec('start "" "http://localhost:' + port + '"');
    } else if (attempts < 60) {
      setTimeout(poll, 400);
    }
  });
  req.on("error", function () {
    if (attempts < 60) {
      setTimeout(poll, 400);
    }
  });
}

poll();
