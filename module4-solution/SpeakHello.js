(function (window) {
  var helloSpeaker = {};
  var speakWord = "Hello";

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // Выставляем helloSpeaker в глобальную область видимости (window)
  window.helloSpeaker = helloSpeaker;

})(window);