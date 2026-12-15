const tv = {
  currentChannel: 1,
  nextChannel() {
    this.currentChannel += 1;
  },
  previousChannel() {
    this.currentChannel -= 1;
  },
  setChannel(number) {
    this.currentChannel = number;
  },
};

tv.nextChannel();
console.log(tv.currentChannel); // 2
tv.setChannel(10);
console.log(tv.currentChannel); // 10
tv.previousChannel();
console.log(tv.currentChannel); // 9

