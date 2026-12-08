function getMessage(): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Your original message");
    }, 1000);
  });
}

getMessage().then((result: string) => {
  console.log(result);
});
