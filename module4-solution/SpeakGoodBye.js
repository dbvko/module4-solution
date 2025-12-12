(function (window) {
  var byeSpeaker = {};
  var speakWord = "Good Bye";

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // Выставляем byeSpeaker в глобальную область видимости (window)
  window.byeSpeaker = byeSpeaker;

})(window);