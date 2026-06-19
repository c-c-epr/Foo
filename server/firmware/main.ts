let num = 0;
let result = "";
input.onButtonPressed(Button.A, function () {
  showNumber(numburToLED(10));
  control.waitMicros(10 * 10 ** 6);
  basic.clearScreen();
});
function numburToLED(num: number) {
  result = "";
  num = num % 32;
  for (let index = 0; index < 5; index++) {
    if (num % 2 == 1) {
      result = "1" + result;
    } else {
      result = "0" + result;
    }
    num = Math.floor(num / 2);
  }
  return result;
}
function showNumber(text: string) {
  for (let j = 0; j <= 4; j++) {
    if (text.charAt(j) == "1") {
      for (let k = 0; k <= 4; k++) {
        led.plot(j, k);
      }
    }
  }
}
