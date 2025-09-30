
import { FieldValue, serverTimestamp } from "firebase/firestore";

export interface UserSettings {
  general: {
    account: {
      username: string;
      email: string;
      picture: string;
    };
    languageAndRegion: {
      language: string;
      timezone: string;
    };
    notifications: {
      pushNotifications: boolean;
      emailNotifications: {
        productUpdates: boolean;
        commentsAndReplies: boolean;
        securityAlerts: boolean;
      };
    };
  };
  display: {
    theme: {
      darkMode: boolean;
      accentColor: string;
      syncWithSystem: boolean;
      contrast: "Normal" | "Medium" | "High";
      colorBlindMode: "none" | "protanopia" | "deuteranopia" | "tritanopia";
      reduceMotion: boolean;
    };
    brightness: {
      screenBrightness: number;
      autoBrightness: boolean;
      nightLight: boolean;
      nightLightWarmth: number;
      blueLightFilter: number;
      autoLockTimer: string;
      screenSaver: string;
    };
    fonts: {
      fontSize: "Small" | "Medium" | "Large";
      fontFamily: string;
      fontWeight: "Light" | "Normal" | "Bold";
      textLegibility: boolean;
      lineHeight: number;
      letterSpacing: number;
    };
    layout: {
      sidebarStyle: "Default" | "Floating";
      dashboardDensity: "Compact" | "Comfortable";
      navigationStyle: "Icons & Text" | "Icons Only";
      showAvatars: boolean;
      startPage: string;
      floatingHeader: boolean;
    };
  };
  preferences: {
    instantBook: boolean;
    selfCheckIn: boolean;
  };
}

export interface UserProfile {
  email: string | null;
  username: string;
  name: string;
  phone: string;
  interests: string[];
  photoURL: string | null;
  createdAt: FieldValue;
  lastLogin: FieldValue;
  settings: UserSettings;
}

export const defaultUserSettings: UserSettings = {
  general: {
    account: {
      username: "",
      email: "",
      picture: ""
    },
    languageAndRegion: {
      language: "en-us",
      timezone: "gmt-7"
    },
    notifications: {
      pushNotifications: false,
      emailNotifications: {
        productUpdates: true,
        commentsAndReplies: true,
        securityAlerts: false
      }
    }
  },
  display: {
    theme: {
      darkMode: false,
      accentColor: "blue-500",
      syncWithSystem: false,
      contrast: "Normal",
      colorBlindMode: "none",
      reduceMotion: false
    },
    brightness: {
      screenBrightness: 50,
      autoBrightness: true,
      nightLight: false,
      nightLightWarmth: 30,
      blueLightFilter: 20,
      autoLockTimer: "5",
      screenSaver: "clock"
    },
    fonts: {
      fontSize: "Medium",
      fontFamily: "inter",
      fontWeight: "Normal",
      textLegibility: false,
      lineHeight: 1.5,
      letterSpacing: 0
    },
    layout: {
      sidebarStyle: "Default",
      dashboardDensity: "Comfortable",
      navigationStyle: "Icons & Text",
      showAvatars: true,
      startPage: "home",
      floatingHeader: false
    }
  },
  preferences: {
    instantBook: false,
    selfCheckIn: true
  }
};

export const createNewUser = (
    email: string | null, 
    username: string, 
    name: string, 
    phone: string, 
    interests: string[], 
    photoURL: string | null
): UserProfile => ({
    email,
    username,
    name,
    phone,
    interests,
    photoURL,
    createdAt: serverTimestamp(),
    lastLogin: serverTimestamp(),
    settings: {
        ...defaultUserSettings,
        general: {
            ...defaultUserSettings.general,
            account: {
                ...defaultUserSettings.general.account,
                username: username,
                email: email || '',
                picture: photoURL || '',
            }
        }
    },
});

export const accentColors = [
    { name: 'Blue', value: 'blue-500' },
    { name: 'Red', value: 'red-500' },
    { name: 'Green', value: 'green-500' },
    { name: 'Yellow', value: 'yellow-500' },
    { name: 'Purple', value: 'purple-500' },
];

export const fontSizes = ["Small", "Medium", "Large"] as const;
export const fontWeights = ["Light", "Normal", "Bold"] as const;
export const dashboardDensities = ["Compact", "Comfortable"] as const;
export const navigationStyles = ["Icons & Text", "Icons Only"] as const;
export const sidebarStyles = ["Default", "Floating"] as const;
export const contrasts = ["Normal", "Medium", "High"] as const;
