interface Developer<T, X = null> {
  name: string;
  salary: number;
  device: {
    brand: string;
    model: string;
    releaseYear: string;
  };
  smartWatch: T;
  bike?: X;
}

interface WithoutBrandWatch {
  heartRate: string;
  stopWatch: boolean;
}

const poorDeveloper: Developer<
  WithoutBrandWatch,
  {
    Model: "yamaha";
    Engine: "200cc";
  }
> = {
  name: "Rakib",
  salary: 30000,
  device: {
    brand: "Asus",
    model: "A35",
    releaseYear: "2022",
  },
  smartWatch: {
    heartRate: "20",
    stopWatch: true,
  },
};

interface withBrandWatch {
  heartRate: string;
  callSupport: boolean;
  calculator: boolean;
  AiFeatures: boolean;
}

const RichDeveloper: Developer<withBrandWatch> = {
  name: "Sakib",
  salary: 50000,
  device: {
    brand: "Acer",
    model: "G35",
    releaseYear: "2025",
  },
  smartWatch: {
    heartRate: "20",
    callSupport: true,
    calculator: true,
    AiFeatures: true,
  },
  bike: null
};
