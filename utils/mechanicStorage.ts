import AsyncStorage from "@react-native-async-storage/async-storage";

export type RequestStatus = "pending" | "accepted" | "in_progress" | "completed";

const MECHANICS_KEY = "@weels_mechanics_v1";
const REQUESTS_KEY = "@weels_mechanic_requests_v1";
const CURRENT_MECHANIC_KEY = "@weels_current_mechanic_v1";
const ACTIVE_REQUEST_KEY = "@weels_active_request_v1";
const SELECTED_SHOP_KEY = "@weels_selected_shop_v1";

export interface Mechanic {
  id: string;
  shopName: string;
  contactName: string;
  email: string;
  phone: string;
  password: string;
  createdAt: string;
  services?: string[];
}

export interface MechanicMedia {
  id: string;
  uri: string;
  type: "image" | "video";
  description?: string;
  phase: "before" | "after";
  createdAt: string;
}

export interface RepairRequest {
  id: string;
  carId?: string;
  customerName: string;
  vehicle: string;
  issue: string;
  status: RequestStatus;
  mechanicId?: string;
  createdAt: string;
  scheduledDate?: string;
  media: MechanicMedia[];
  mileage?: string;
}

export const registerMechanic = async (
  mechanic: Omit<Mechanic, "id" | "createdAt">
): Promise<Mechanic> => {
  const mechanics = await getMechanics();
  const existing = mechanics.find(
    (m) => m.email.toLowerCase() === mechanic.email.toLowerCase()
  );

  if (existing) {
    throw new Error("A mechanic with this email already exists.");
  }

  const newMechanic: Mechanic = {
    ...mechanic,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  const updated = [...mechanics, newMechanic];
  await AsyncStorage.setItem(MECHANICS_KEY, JSON.stringify(updated));

  return newMechanic;
};

export const loginMechanic = async (
  email: string,
  password: string
): Promise<Mechanic | null> => {
  const mechanics = await getMechanics();
  const mechanic = mechanics.find(
    (m) =>
      m.email.toLowerCase() === email.toLowerCase() && m.password === password
  );

  if (!mechanic) {
    return null;
  }

  await AsyncStorage.setItem(CURRENT_MECHANIC_KEY, mechanic.id);
  return mechanic;
};

export const logoutMechanic = async () => {
  await AsyncStorage.removeItem(CURRENT_MECHANIC_KEY);
};

export const getCurrentMechanic = async (): Promise<Mechanic | null> => {
  const mechanics = await getMechanics();
  const mechanicId = await AsyncStorage.getItem(CURRENT_MECHANIC_KEY);
  if (!mechanicId) return null;
  return mechanics.find((mechanic) => mechanic.id === mechanicId) || null;
};

export const getMechanics = async (): Promise<Mechanic[]> => {
  const json = await AsyncStorage.getItem(MECHANICS_KEY);
  return json ? (JSON.parse(json) as Mechanic[]) : [];
};

export const demoMechanicShops = [
  {
    id: "shop-1",
    name: "Apex Auto Works",
    rating: 4.9,
    distance: "2.1 mi",
    specialties: ["Brakes", "Diagnostics", "Suspension"],
    repairRequestId: "req-1",
  },
  {
    id: "shop-2",
    name: "Greenlane Mechanics",
    rating: 4.7,
    distance: "4.5 mi",
    specialties: ["EV service", "Tires", "Batteries"],
    repairRequestId: "req-3",
  },
];
export const getRepairRequests = async (): Promise<RepairRequest[]> => {
  const json = await AsyncStorage.getItem(REQUESTS_KEY);
  let requests: RepairRequest[] = json ? JSON.parse(json) : [];

  if (requests.length === 0) {
    requests = seedRepairRequests();
  }

  if (!requests.some((req) => req.status === "pending")) {
    requests = [...requests, createDemoPendingRequest()];
  }

  await AsyncStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  return requests;
};

export const getRepairRequestById = async (
  id: string
): Promise<RepairRequest | null> => {
  const requests = await getRepairRequests();
  return requests.find((req) => req.id === id) || null;
};

export const assignRequestToMechanic = async (
  requestId: string,
  mechanicId: string
): Promise<RepairRequest | null> => {
  const requests = await getRepairRequests();
  const index = requests.findIndex((req) => req.id === requestId);
  if (index === -1) return null;

  const updatedRequest: RepairRequest = {
    ...requests[index],
    mechanicId,
    status:
      requests[index].status === "pending"
        ? "accepted"
        : requests[index].status,
  };

  requests[index] = updatedRequest;
  await AsyncStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  return updatedRequest;
};

export const updateRequestStatus = async (
  requestId: string,
  status: RequestStatus
): Promise<RepairRequest | null> => {
  const requests = await getRepairRequests();
  const index = requests.findIndex((req) => req.id === requestId);
  if (index === -1) return null;

  requests[index] = {
    ...requests[index],
    status,
  };

  await AsyncStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  return requests[index];
};

export const addMechanicMedia = async (
  requestId: string,
  media: Omit<MechanicMedia, "id" | "createdAt">
): Promise<MechanicMedia | null> => {
  const requests = await getRepairRequests();
  const index = requests.findIndex((req) => req.id === requestId);
  if (index === -1) return null;

  const newMedia: MechanicMedia = {
    ...media,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  const existingMedia = requests[index].media || [];
  requests[index] = {
    ...requests[index],
    media: [...existingMedia, newMedia],
  };

  await AsyncStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  return newMedia;
};

const seedRepairRequests = (): RepairRequest[] => [
  {
    id: "req-1",
    customerName: "Alicia Stone",
    vehicle: "2015 Honda Civic LX",
    issue: "Front brake pads worn out, grinding noise",
    status: "pending",
    createdAt: new Date().toISOString(),
    scheduledDate: "2025-02-05",
    mileage: "98,230",
    media: [],
  },
  {
    id: "req-2",
    customerName: "Jordan Mills",
    vehicle: "2018 Ford F-150",
    issue: "Check engine light + rough idle",
    status: "accepted",
    mechanicId: "seed-mechanic",
    createdAt: new Date().toISOString(),
    scheduledDate: "2025-02-02",
    mileage: "63,410",
    media: [],
  },
  {
    id: "req-3",
    customerName: "Leslie Harper",
    vehicle: "2020 Tesla Model 3",
    issue: "Drive unit vibration at 45 mph",
    status: "pending",
    createdAt: new Date().toISOString(),
    scheduledDate: "2025-02-10",
    mileage: "24,120",
    media: [],
  },
];

const createDemoPendingRequest = (): RepairRequest => ({
  id: `demo-${Date.now()}`,
  customerName: "Demo Customer",
  vehicle: "2019 BMW X3",
  issue: "Suspension noise on potholes",
  status: "pending",
  createdAt: new Date().toISOString(),
  scheduledDate: "2025-02-15",
  mileage: "45,870",
  media: [],
});

export const setActiveRepairRequestId = async (id: string) => {
  await AsyncStorage.setItem(ACTIVE_REQUEST_KEY, id);
};

export const getActiveRepairRequest = async (): Promise<RepairRequest | null> => {
  const id = await AsyncStorage.getItem(ACTIVE_REQUEST_KEY);
  if (!id) return null;
  return getRepairRequestById(id);
};

export const setSelectedShopId = async (shopId: string) => {
  await AsyncStorage.setItem(SELECTED_SHOP_KEY, shopId);
};

export const getSelectedShopId = async (): Promise<string | null> => {
  return AsyncStorage.getItem(SELECTED_SHOP_KEY);
};

