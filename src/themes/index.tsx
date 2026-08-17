// themes.ts

export interface Theme {
    body: string;
    text: string;
    fontFamily: string;
    bodyRgba: string;
    textRgba: string;
  }
  
  export const lightTheme: Theme = {
    body: "#FCF6F4",
    text: "#000000",
    fontFamily: "'Source Sans Pro', sans-serif",
    bodyRgba: "252, 246, 244",
    textRgba: "0,0,0",
  };
  
  export const darkTheme: Theme = {
    body: "#000000",
    text: "#FCF6F4",
    fontFamily: "'Source Sans Pro', sans-serif",
    bodyRgba: "252, 246, 244",
    textRgba: "0,0,0",
  };
  