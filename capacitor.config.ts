type CapacitorConfig = {
  appId?: string;
  appName?: string;
  webDir?: string;
  backgroundColor?: string;
  server?: {
    url?: string;
    cleartext?: boolean;
    androidScheme?: string;
    allowNavigation?: string[];
  };
  android?: {
    allowMixedContent?: boolean;
    backgroundColor?: string;
  };
  plugins?: Record<string, Record<string, unknown>>;
};

const PRODUCTION_HOST = "captain.juone.in";
const devUrl = process.env.CAP_DEV_URL;

const config: CapacitorConfig = {
  appId: "com.juone.captain",
  appName: "JuCaptain",
  webDir: "www",
  backgroundColor: "#FFFAF6",
  server: {
    url: devUrl ?? `https://${PRODUCTION_HOST}`,
    cleartext: Boolean(devUrl),
    androidScheme: "https",
    allowNavigation: [
      PRODUCTION_HOST,
      "*.firebaseapp.com",
      "*.googleapis.com",
      "*.google.com",
      "*.gstatic.com",
      "*.recaptcha.net",
      "checkout.razorpay.com",
      "api.razorpay.com",
      "*.razorpay.com",
    ],
  },
  android: {
    allowMixedContent: false,
    backgroundColor: "#FFFAF6",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: "#F47B20",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#FFFAF6",
    },
  },
};

export default config;
