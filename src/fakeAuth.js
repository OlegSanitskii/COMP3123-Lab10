// Not used anymore. Kept only as an example of client-side only auth.
export function fakeLogin(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "123") {
        resolve("FAKE_JWT_TOKEN_ABC123");
      } else {
        reject("Incorrect credentials");
      }
    }, 500);
  });
}
