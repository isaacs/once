var test = require('tap').test
var once = require('../once.js')

function greet (name, cb) {
  // return is missing from the if statement
  // when no name is passed, the callback is called twice
  if (!name) cb('Hello anonymous')
  cb('Hello ' + name)
}

test('readme example: once(log)', function (t) {
  var logged = []
  function log (msg) {
    logged.push(msg)
  }

  t.doesNotThrow(function () {
    greet(null, once(log))
  })
  t.same(logged, ['Hello anonymous'])
  t.end()
})

test('readme example: once.strict(log)', function (t) {
  var logged = []
  function log (msg) {
    logged.push(msg)
  }

  t.throws(function () {
    greet(null, once.strict(log))
  }, /log shouldn't be called more than once/)
  t.same(logged, ['Hello anonymous'])
  t.end()
})
