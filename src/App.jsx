// @ts-nocheck
import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  BedDouble,
  Wine,
  Coffee,
  UtensilsCrossed,
  CalendarDays,
  PartyPopper,
  Users,
  Wrench,
  Truck,
  CheckCircle2,
  CreditCard,
  TrendingUp,
  Contact,
  Database,
  Search,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  AlertTriangle,
  Trash2,
  LogOut,
  Settings,
  Eye,
  History,
  StickyNote,
  Tag,
  Info,
  Baby,
  Car,
  Grid3x3,
  Table2,
  Menu,
  LayoutGrid,
  QrCode,
  Copy,
  Link2,
  Phone,
  MessageCircle,
  UserPlus,
  ClipboardCheck,
  LogIn,
  Landmark,
  ShieldCheck,
  KeyRound,
  Wallet,
  ListChecks,
  ToggleLeft,
  ToggleRight,
  ShoppingCart,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
const BRAND = "#E2001A";
const BRAND_DARK = "#8C0000";
const INK = "#17181C";

const STATUS = {
  libre: { label: "Libre", dot: "#10B981", text: "#047857", bg: "#ECFDF5", border: "#A7F3D0" },
  occupee: { label: "Occupée", dot: BRAND, text: BRAND_DARK, bg: "#FEF2F2", border: "#FECACA" },
  reservee: { label: "Réservée", dot: "#D97706", text: "#92400E", bg: "#FFFBEB", border: "#FDE68A" },
  nettoyage: { label: "Nettoyage", dot: "#7C3AED", text: "#5B21B6", bg: "#F5F3FF", border: "#DDD6FE" },
};

const RES_STATUS = {
  "Confirmée": { bg: "#FFFBEB", text: "#92400E" },
  "En cours": { bg: "#FEF2F2", text: BRAND_DARK },
  "Terminée": { bg: "#F4F4F5", text: "#52525B" },
  "Annulée": { bg: "#F4F4F5", text: "#A1A1AA" },
};

const NAV_GROUPS = [
  { label: "Vue d'ensemble", items: [{ id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard }] },
  { label: "Hébergement", items: [{ id: "chambres", label: "Chambres", icon: BedDouble }] },
  {
    label: "Restauration",
    items: [
      { id: "bar", label: "Bar", icon: Wine },
      { id: "cafeteria", label: "Cafétéria", icon: Coffee },
      { id: "cuisine", label: "Cuisine", icon: UtensilsCrossed },
    ],
  },
  {
    label: "Espaces",
    items: [
      { id: "salles", label: "Salles de réunion", icon: CalendarDays },
      { id: "evenementiel", label: "Espace événementiel", icon: PartyPopper },
    ],
  },
  {
    label: "Ressources",
    items: [
      { id: "personnel", label: "Personnel", icon: Users },
      { id: "appareils", label: "Appareils", icon: Wrench },
      { id: "fournisseurs", label: "Fournisseurs", icon: Truck },
      { id: "validations", label: "Validations", icon: CheckCircle2 },
    ],
  },
  {
    label: "Pilotage",
    items: [
      { id: "caisse", label: "Caisse", icon: CreditCard },
      { id: "ventes", label: "Ventes & CA", icon: TrendingUp },
      { id: "clients", label: "Clients", icon: Contact },
    ],
  },
  { label: "Système", items: [{ id: "administration", label: "Administration", icon: Database }] },
];

const PAGE_META = {
  dashboard: { title: "Tableau de bord", subtitle: "Vue d'ensemble de l'activité — aujourd'hui" },
  chambres: { title: "Chambres", subtitle: "Plan, calendrier, réservations et tarifs" },
  bar: { title: "Bar", subtitle: "Commandes et stock du bar" },
  cafeteria: { title: "Cafétéria", subtitle: "Commandes et stock de la cafétéria" },
  cuisine: { title: "Cuisine", subtitle: "Production et stock cuisine" },
  salles: { title: "Salles de réunion", subtitle: "Réservations et disponibilité des salles" },
  evenementiel: { title: "Espace événementiel", subtitle: "Devis, contrats et planning des événements" },
  personnel: { title: "Personnel", subtitle: "Équipes, plannings et présence" },
  appareils: { title: "Appareils & équipements", subtitle: "Inventaire et tickets de maintenance" },
  fournisseurs: { title: "Fournisseurs", subtitle: "Commandes et base fournisseurs" },
  validations: { title: "Validations internes", subtitle: "Demandes en attente d'approbation" },
  caisse: { title: "Caisse", subtitle: "Encaissement multi-points de vente" },
  ventes: { title: "Ventes & chiffre d'affaires", subtitle: "Analyse des ventes par service" },
  clients: { title: "Base clients", subtitle: "Fiches clients et historique de séjour" },
  administration: { title: "Administration", subtitle: "Comptes, rôles et journal des accès" },
};

const ROOM_TYPES = {
  Standard: {
    price: 62000,
    capacity: 2,
    desc: "Chambre confortable avec lit double, idéale pour un séjour court.",
    amenities: ["Wifi", "TV", "Climatisation"],
  },
  Confort: {
    price: 95000,
    capacity: 2,
    desc: "Espace plus spacieux avec coin salon et vue partielle sur le jardin.",
    amenities: ["Wifi", "TV", "Climatisation", "Minibar"],
  },
  Suite: {
    price: 145000,
    capacity: 3,
    desc: "Suite haut de gamme avec salon séparé et vue panoramique.",
    amenities: ["Wifi", "TV", "Climatisation", "Minibar", "Peignoirs"],
  },
};

const EXTRAS = [
  { id: "breakfast", label: "Petit-déjeuner", price: 8000, unit: "/ nuit / pers.", icon: Coffee },
  { id: "crib", label: "Lit bébé", price: 3000, unit: "forfait unique", icon: Baby },
  { id: "parking", label: "Parking", price: 2000, unit: "/ nuit", icon: Car },
];

const GUESTS = ["A. Kouassi", "M. Traoré", "S. Ben Ali", "L. Diarra", "R. N'Guessan", "F. Coulibaly", "H. Ouedraogo", "J. Konan"];

const HISTORY = {
  "101": [
    { client: "A. Kouassi", arrival: "12 juin 2026", departure: "15 juin 2026", montant: 186000 },
    { client: "P. Yao", arrival: "2 mars 2026", departure: "4 mars 2026", montant: 124000 },
  ],
  "305": [{ client: "L. Diarra", arrival: "20 mai 2026", departure: "24 mai 2026", montant: 580000 }],
};

const NOTES_SEED = {
  "212": "Cliente fidèle — préfère une chambre calme, loin de l'ascenseur. Allergique aux plumes (oreillers synthétiques fournis).",
};

const SEGMENT_STYLE = {
  VIP: { bg: "#FEF2F2", text: BRAND_DARK },
  "Fidèle": { bg: "#FFFBEB", text: "#92400E" },
  Standard: { bg: "#F4F4F5", text: "#52525B" },
};

const CLIENTS_SEED = [
  { id: "C1", nom: "Kouassi", prenom: "Aïcha", telephone: "+225 07 08 12 34 56", email: "aicha.kouassi@example.com", nationalite: "Ivoirienne", segment: "VIP", sejours: 5 },
  { id: "C2", nom: "Traoré", prenom: "Moussa", telephone: "+225 01 22 33 44 55", email: "m.traore@example.com", nationalite: "Malienne", segment: "Fidèle", sejours: 3 },
  { id: "C3", nom: "Ben Ali", prenom: "Sami", telephone: "+225 05 66 77 88 99", email: "sami.benali@example.com", nationalite: "Tunisienne", segment: "Standard", sejours: 1 },
  { id: "C4", nom: "Diarra", prenom: "Leïla", telephone: "+225 07 11 22 33 44", email: "leila.diarra@example.com", nationalite: "Ivoirienne", segment: "Fidèle", sejours: 4 },
  { id: "C5", nom: "N'Guessan", prenom: "Roger", telephone: "+225 01 99 88 77 66", email: "r.nguessan@example.com", nationalite: "Ivoirienne", segment: "Standard", sejours: 2 },
  { id: "C6", nom: "Coulibaly", prenom: "Fatoumata", telephone: "+225 05 44 55 66 77", email: "f.coulibaly@example.com", nationalite: "Burkinabè", segment: "VIP", sejours: 6 },
];

const ID_SHEETS_SEED = [
  { id: "ID1", client: "Sami Ben Ali", ref: "Chambre 205", status: "en_attente", token: "a1b2c3", createdAt: "aujourd'hui" },
  {
    id: "ID2",
    client: "Roger N'Guessan",
    ref: "Chambre 311",
    status: "complete",
    token: "d4e5f6",
    createdAt: "hier",
    piece: { type: "CNI", numero: "CI0234567", naissance: "14/03/1990", nationalite: "Ivoirienne", adresse: "Cocody, Abidjan" },
  },
];

const PROSPECTS_SEED = [
  { id: "P1", nom: "Koffi", prenom: "Yves", telephone: "+225 07 55 12 34", status: "Nouveau", date: "18 août" },
  { id: "P2", nom: "Sanogo", prenom: "Aminata", telephone: "+225 01 44 22 11", status: "Contacté", date: "15 août" },
];

const PROSPECT_STATUS_STYLE = {
  "Nouveau": { bg: "#FFFBEB", text: "#92400E" },
  "Contacté": { bg: "#EFF6FF", text: "#1D4ED8" },
  "Converti": { bg: "#ECFDF5", text: "#047857" },
};

const ROLES_LIST = ["Directeur hôtel", "Responsable réception", "Réceptionniste", "Housekeeping Manager", "Comptable", "RH", "Barman"];

const USERS_SEED = [
  { id: "U1", name: "Aïcha Konaté", email: "a.konate@residencesouad.ci", roles: ["Réceptionniste"], status: "Actif", lastLogin: "Aujourd'hui, 08:42" },
  { id: "U2", name: "Sarah Ben Ali", email: "s.benali@residencesouad.ci", roles: ["RH"], status: "Actif", lastLogin: "Hier, 17:10" },
  { id: "U3", name: "Konan Yao", email: "k.yao@residencesouad.ci", roles: ["Barman"], status: "Actif", lastLogin: "Aujourd'hui, 10:15" },
  { id: "U4", name: "Fatou Cissé", email: "f.cisse@residencesouad.ci", roles: ["Comptable"], status: "Inactif", lastLogin: "12 août" },
  { id: "U5", name: "Moussa Diarra", email: "m.diarra@residencesouad.ci", roles: ["Directeur hôtel"], status: "Actif", lastLogin: "Aujourd'hui, 09:00" },
  { id: "U6", name: "Léa N'Dri", email: "l.ndri@residencesouad.ci", roles: ["Housekeeping Manager"], status: "Actif", lastLogin: "Aujourd'hui, 07:55" },
];

const PERMISSIONS_BY_ROLE = {
  "Directeur hôtel": {
    "Chambres / Réservations": ["V", "C", "M", "Va"],
    "Housekeeping / Maintenance": ["V", "C", "M", "Va"],
    "Caisse": ["V", "Ex"],
    "Décaissements": ["V", "Ap"],
    "RH / Planning": ["V", "C", "M", "Va"],
    "Administration": ["V"],
  },
  "Responsable réception": {
    "Chambres / Réservations": ["V", "C", "M", "Va"],
    "Housekeeping / Maintenance": ["V"],
    "Caisse": ["V", "C", "Ex"],
    "Décaissements": [],
    "RH / Planning": [],
    "Administration": [],
  },
  "Réceptionniste": {
    "Chambres / Réservations": ["V", "C", "M"],
    "Housekeeping / Maintenance": [],
    "Caisse": ["V", "C"],
    "Décaissements": [],
    "RH / Planning": [],
    "Administration": [],
  },
  "Housekeeping Manager": {
    "Chambres / Réservations": ["V", "M"],
    "Housekeeping / Maintenance": ["V", "C", "M", "Va"],
    "Caisse": [],
    "Décaissements": [],
    "RH / Planning": [],
    "Administration": [],
  },
  "Comptable": {
    "Chambres / Réservations": ["V"],
    "Housekeeping / Maintenance": [],
    "Caisse": ["V", "Ex"],
    "Décaissements": ["V", "Ex"],
    "RH / Planning": [],
    "Administration": [],
  },
  "RH": {
    "Chambres / Réservations": [],
    "Housekeeping / Maintenance": [],
    "Caisse": [],
    "Décaissements": [],
    "RH / Planning": ["V", "C", "M"],
    "Administration": [],
  },
  "Barman": {
    "Chambres / Réservations": [],
    "Housekeeping / Maintenance": [],
    "Caisse": ["V", "C"],
    "Décaissements": [],
    "RH / Planning": [],
    "Administration": [],
  },
};
const PERM_ACTIONS = ["V", "C", "M", "S", "Va", "Ex", "Ap"];

const AUDIT_LOG_SEED = [
  { id: "A1", user: "Aïcha Konaté", action: "Check-in", entity: "Réservation R3", detail: "Statut : Confirmée → En cours", when: "Aujourd'hui, 08:42" },
  { id: "A2", user: "Moussa Diarra", action: "Remise appliquée", entity: "Commande Bar #128", detail: "0 F → -12 000 F (remise 15%)", when: "Aujourd'hui, 08:10" },
  { id: "A3", user: "Sarah Ben Ali", action: "Création utilisateur", entity: "Compte K. Yao", detail: "Rôle attribué : Barman", when: "Hier, 17:05" },
  { id: "A4", user: "Fatou Cissé", action: "Modification tarif", entity: "Type de chambre Suite", detail: "140 000 F → 145 000 F", when: "18 août, 14:20" },
  { id: "A5", user: "Directeur hôtel", action: "Approbation décaissement", entity: "Demande #DEC-042", detail: "Montant 320 000 F — Approuvé", when: "18 août, 11:02" },
  { id: "A6", user: "Aïcha Konaté", action: "Annulation réservation", entity: "Réservation R9", detail: "Statut : Confirmée → Annulée", when: "17 août, 16:40" },
  { id: "A7", user: "Système", action: "Alerte stock", entity: "Eau minérale (Bar)", detail: "Seuil critique atteint", when: "17 août, 09:00" },
];

function fmtNow() {
  return "Aujourd'hui, " + new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

/* ------------------------------------------------------------------ */
/* Fournisseurs, achats & validations                                   */
/* ------------------------------------------------------------------ */
const SUPPLIERS_SEED = [
  { id: "F1", name: "Ivoire Fraîcheur", category: "Aliments frais", contact: "K. Assamoi", phone: "+225 07 12 34 56", orders: 14 },
  { id: "F2", name: "Distribio CI", category: "Boissons", phone: "+225 05 22 33 44", contact: "M. Bakayoko", orders: 9 },
  { id: "F3", name: "Linge & Confort", category: "Linge & blanchisserie", contact: "S. Traoré", phone: "+225 01 44 55 66", orders: 5 },
  { id: "F4", name: "TechnoMaintenance CI", category: "Équipements techniques", contact: "R. Koffi", phone: "+225 07 88 99 00", orders: 7 },
  { id: "F5", name: "Cosméti Hôtel", category: "Produits chambres", contact: "A. Sylla", phone: "+225 05 66 11 22", orders: 11 },
];

const PO_STATUS_STYLE = {
  "Brouillon": { bg: "#F4F4F5", text: "#52525B" },
  "En attente de validation": { bg: "#FFFBEB", text: "#92400E" },
  "Confirmée": { bg: "#EFF6FF", text: "#1D4ED8" },
  "Reçue": { bg: "#ECFDF5", text: "#047857" },
  "Rejetée": { bg: "#FEF2F2", text: "#8C0000" },
  "Litige": { bg: "#FEF2F2", text: "#8C0000" },
};

const PURCHASE_ORDERS_SEED = [
  { id: "BC1", supplierId: "F1", items: [{ label: "Légumes frais", qty: 40, unitPrice: 1500 }, { label: "Fruits de saison", qty: 20, unitPrice: 2000 }], requester: "Moussa Diarra (Cuisine)", status: "Confirmée", createdAt: "18 août" },
  { id: "BC2", supplierId: "F2", items: [{ label: "Eau minérale 50cl (carton)", qty: 30, unitPrice: 6000 }], requester: "Konan Yao (Bar)", status: "Reçue", createdAt: "15 août" },
  { id: "BC3", supplierId: "F4", items: [{ label: "Climatiseur split 12000 BTU", qty: 2, unitPrice: 285000 }], requester: "Ibrahim Traoré (Maintenance)", status: "En attente de validation", createdAt: "Aujourd'hui" },
];

// matrice de seuils configurable (montant -> rôle validateur)
const THRESHOLDS_SEED = [
  { id: "T1", min: 0, max: 100000, role: "Responsable réception" },
  { id: "T2", min: 100000, max: 500000, role: "Directeur hôtel" },
  { id: "T3", min: 500000, max: 2000000, role: "Directeur Général" },
  { id: "T4", min: 2000000, max: null, role: "Propriétaire" },
];

function requiredRoleFor(amount, thresholds) {
  const sorted = [...thresholds].sort((a, b) => a.min - b.min);
  const found = sorted.find((t) => amount >= t.min && (t.max === null || amount < t.max));
  return found ? found.role : sorted[sorted.length - 1].role;
}

const VALIDATION_STATUS_STYLE = {
  "En attente": { bg: "#FFFBEB", text: "#92400E" },
  "Approuvée": { bg: "#ECFDF5", text: "#047857" },
  "Rejetée": { bg: "#FEF2F2", text: "#8C0000" },
};

const VALIDATIONS_SEED = [
  { id: "V1", type: "Bon de commande", reference: "BC3", supplier: "TechnoMaintenance CI", amount: 570000, requester: "Ibrahim Traoré (Maintenance)", requiredRole: requiredRoleFor(570000, THRESHOLDS_SEED), status: "En attente", createdAt: "Aujourd'hui" },
];

function copyToClipboard(text) {
  try {
    navigator.clipboard.writeText(text);
  } catch (e) {
    /* copie indisponible dans cet aperçu */
  }
}

/* ------------------------------------------------------------------ */
/* Date helpers                                                        */
/* ------------------------------------------------------------------ */
function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}
function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}
function nightsBetween(a, b) {
  return Math.max(1, Math.round((b - a) / 86400000));
}
function fmtShort(d) {
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
}
function fmtWeekday(d) {
  return d.toLocaleDateString("fr-FR", { weekday: "short" });
}
function toInputValue(d) {
  return d.toISOString().slice(0, 10);
}
function fmt(n) {
  return Math.round(n).toLocaleString("fr-FR") + " F";
}
function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

/* ------------------------------------------------------------------ */
/* QR code visuel (déterministe, généré côté client)                   */
/* ------------------------------------------------------------------ */
function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h || 1;
}
function mulberry32(seed) {
  let a = seed;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function buildQrMatrix(value, n = 21) {
  const rand = mulberry32(hashCode(value));
  const grid = Array.from({ length: n }, () => Array.from({ length: n }, () => rand() < 0.42));
  const finder = (ox, oy) => {
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) {
        const border = i === 0 || i === 6 || j === 0 || j === 6;
        const inner = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        grid[oy + i][ox + j] = border || inner;
      }
    }
  };
  finder(0, 0);
  finder(n - 7, 0);
  finder(0, n - 7);
  return grid;
}
function QrCodeVisual({ value, size = 168 }) {
  const n = 21;
  const grid = useMemo(() => buildQrMatrix(value, n), [value]);
  const cell = size / n;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg" style={{ backgroundColor: "white" }}>
      {grid.map((row, y) => row.map((on, x) => (on ? <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={INK} /> : null)))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Mock data builders                                                  */
/* ------------------------------------------------------------------ */
function buildRooms() {
  const pattern = [
    "libre", "occupee", "occupee", "reservee", "libre", "nettoyage", "occupee", "libre",
    "occupee", "libre", "reservee", "occupee", "libre", "occupee", "nettoyage", "libre",
    "reservee", "occupee", "libre", "occupee", "libre", "occupee", "reservee", "libre",
  ];
  const rooms = [];
  let g = 0;
  for (let floor = 1; floor <= 3; floor++) {
    for (let i = 1; i <= 8; i++) {
      const idx = (floor - 1) * 8 + (i - 1);
      const status = pattern[idx % pattern.length];
      const type = floor === 3 ? "Suite" : floor === 2 ? "Confort" : "Standard";
      const number = `${floor}${String(i).padStart(2, "0")}`;
      rooms.push({
        id: number,
        floor,
        type,
        status,
        guest: status === "occupee" || status === "reservee" ? GUESTS[g++ % GUESTS.length] : null,
        price: ROOM_TYPES[type].price,
      });
    }
  }
  return rooms;
}

function buildReservations(rooms, today) {
  const res = [];
  let n = 1;
  let firstOccupee = true;
  let firstReservee = true;
  rooms.forEach((room) => {
    if (room.status === "occupee") {
      const arrival = addDays(today, -(1 + (room.id.charCodeAt(2) % 3)));
      const departure = firstOccupee ? today : addDays(today, 1 + (room.id.charCodeAt(1) % 3));
      firstOccupee = false;
      res.push({
        id: `R${n++}`,
        client: room.guest,
        roomId: room.id,
        type: room.type,
        arrival,
        departure,
        status: "En cours",
        montant: nightsBetween(arrival, departure) * room.price,
        extras: [],
      });
    } else if (room.status === "reservee") {
      const arrival = firstReservee ? today : addDays(today, 1 + (room.id.charCodeAt(2) % 4));
      firstReservee = false;
      const nights = 1 + (room.id.charCodeAt(1) % 3);
      const departure = addDays(arrival, nights);
      res.push({
        id: `R${n++}`,
        client: room.guest,
        roomId: room.id,
        type: room.type,
        arrival,
        departure,
        status: "Confirmée",
        montant: nights * room.price,
        extras: [],
      });
    }
  });

  const futureSeeds = [
    { roomId: "104", offset: 6, nights: 3 },
    { roomId: "203", offset: 8, nights: 2 },
    { roomId: "301", offset: 5, nights: 4 },
    { roomId: "108", offset: 9, nights: 2 },
  ];
  futureSeeds.forEach((f, i) => {
    const room = rooms.find((r) => r.id === f.roomId);
    if (!room) return;
    const arrival = addDays(today, f.offset);
    const departure = addDays(arrival, f.nights);
    res.push({
      id: `R${n++}`,
      client: GUESTS[(i + 3) % GUESTS.length],
      roomId: room.id,
      type: room.type,
      arrival,
      departure,
      status: "Confirmée",
      montant: f.nights * room.price,
      extras: [],
    });
  });

  const roomA = rooms.find((r) => r.id === "101");
  const roomB = rooms.find((r) => r.id === "205");
  if (roomA) {
    const arrival = addDays(today, -12);
    const departure = addDays(today, -9);
    res.push({
      id: `R${n++}`,
      client: "P. Yao",
      roomId: roomA.id,
      type: roomA.type,
      arrival,
      departure,
      status: "Terminée",
      montant: nightsBetween(arrival, departure) * roomA.price,
      extras: [],
    });
  }
  if (roomB) {
    const arrival = addDays(today, 3);
    const departure = addDays(today, 5);
    res.push({
      id: `R${n++}`,
      client: "K. Sanogo",
      roomId: roomB.id,
      type: roomB.type,
      arrival,
      departure,
      status: "Annulée",
      montant: nightsBetween(arrival, departure) * roomB.price,
      extras: [],
    });
  }
  return res;
}

/* ------------------------------------------------------------------ */
/* Small UI atoms                                                      */
/* ------------------------------------------------------------------ */
function Pill({ children, style }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={style}>
      {children}
    </span>
  );
}

function KpiCard({ label, value, delta, positive, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-neutral-500">{label}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: "#FEF2F2", color: BRAND }}>
          <Icon size={18} strokeWidth={2} />
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight text-neutral-900">{value}</p>
      {delta && (
        <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold" style={{ color: positive ? "#047857" : BRAND_DARK }}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {delta}
          <span className="font-normal text-neutral-400">vs hier</span>
        </div>
      )}
    </div>
  );
}

function SectionCard({ title, action, children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar & Topbar                                                     */
/* ------------------------------------------------------------------ */
function Sidebar({ active, onNavigate, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div onClick={onCloseMobile} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-shrink-0 flex-col border-r border-neutral-200 bg-white shadow-xl transition-transform duration-200 lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl text-lg font-black text-white" style={{ backgroundColor: BRAND }}>
              E
            </div>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-neutral-900">HotelSuite</p>
              <p className="text-[11px] text-neutral-400">by Eurolien Group</p>
            </div>
          </div>
          <button onClick={onCloseMobile} className="text-neutral-400 hover:text-neutral-700 lg:hidden">
            <X size={18} />
          </button>
        </div>

        <button className="mx-4 mb-4 flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-left hover:bg-neutral-100">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wide text-neutral-400">Établissement</p>
            <p className="text-[13px] font-semibold text-neutral-800">Résidence Souad</p>
          </div>
          <ChevronDown size={15} className="text-neutral-400" />
        </button>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = active === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium transition-colors"
                      style={isActive ? { backgroundColor: "#FEF2F2", color: BRAND_DARK } : { color: "#3F3F46" }}
                      onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = "#F5F5F5"; }}
                      onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = "transparent"; }}
                    >
                      <Icon size={16} strokeWidth={2} style={{ color: isActive ? BRAND : "#A1A1AA" }} />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-neutral-200 p-3">
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-neutral-500 hover:bg-neutral-50">
            <Settings size={16} /> Paramètres
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-neutral-500 hover:bg-neutral-50">
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ title, subtitle, onNewReservation, onOpenMobileNav }) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 py-3.5 sm:px-6 lg:px-8 lg:py-4">
      <div className="flex min-w-0 items-center gap-3">
        <button onClick={onOpenMobileNav} className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:bg-neutral-50 lg:hidden">
          <Menu size={17} />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-bold text-neutral-900 sm:text-lg">{title}</h1>
          <p className="hidden truncate text-[13px] text-neutral-400 sm:block">{subtitle}</p>
        </div>
      </div>
      <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 md:flex">
          <Search size={15} className="text-neutral-400" />
          <input placeholder="Rechercher…" className="w-32 bg-transparent text-[13px] outline-none placeholder:text-neutral-400 lg:w-40" />
        </div>
        <button className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:bg-neutral-50">
          <Bell size={16} />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: BRAND }}>
            3
          </span>
        </button>
        <button
          onClick={onNewReservation}
          className="flex flex-shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-white shadow-sm hover:opacity-90 sm:px-3.5"
          style={{ backgroundColor: BRAND }}
        >
          <Plus size={15} />
          <span className="hidden sm:inline">Nouvelle réservation</span>
        </button>
        <div className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white sm:flex" style={{ backgroundColor: BRAND_DARK }}>
          AK
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard view                                                       */
/* ------------------------------------------------------------------ */
function DashboardView({ rooms }) {
  const counts = useMemo(() => {
    const c = { libre: 0, occupee: 0, reservee: 0, nettoyage: 0 };
    rooms.forEach((r) => c[r.status]++);
    return c;
  }, [rooms]);
  const occupancyRate = Math.round(((counts.occupee + counts.reservee) / rooms.length) * 100);
  const pieData = Object.keys(STATUS).map((key) => ({ name: STATUS[key].label, value: counts[key], color: STATUS[key].dot }));
  const REVENUE_DATA = [
    { day: "Mer 12", chambres: 1180, restauration: 420, evenementiel: 0 },
    { day: "Jeu 13", chambres: 1320, restauration: 460, evenementiel: 0 },
    { day: "Ven 14", chambres: 1540, restauration: 610, evenementiel: 350 },
    { day: "Sam 15", chambres: 1890, restauration: 780, evenementiel: 900 },
    { day: "Dim 16", chambres: 1710, restauration: 690, evenementiel: 0 },
    { day: "Lun 17", chambres: 1260, restauration: 400, evenementiel: 0 },
    { day: "Mar 18", chambres: 1450, restauration: 520, evenementiel: 220 },
  ];
  const VALIDATIONS = [
    { id: 1, label: "Remise 15% — Note bar table 4", requester: "S. Bar", amount: "12 000 F", urgent: true },
    { id: 2, label: "Bon de commande — Légumes frais", requester: "Cuisine", amount: "84 500 F", urgent: false },
    { id: 3, label: "Congé — 3 jours, du 25 au 27 août", requester: "A. Réception", amount: null, urgent: false },
  ];
  const ALERTS = [
    { id: 1, label: "Stock critique — Eau minérale (Bar)", level: "high" },
    { id: 2, label: "Stock faible — Farine (Cuisine)", level: "medium" },
    { id: 3, label: "Ticket maintenance ouvert — Clim. chambre 212", level: "medium" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Taux d'occupation" value={`${occupancyRate}%`} delta="+4 pts" positive icon={BedDouble} />
        <KpiCard label="CA du jour" value="2 190 000 F" delta="+8,2 %" positive icon={TrendingUp} />
        <KpiCard label="Réservations aujourd'hui" value="12" delta="+3" positive icon={CalendarDays} />
        <KpiCard label="Personnel présent" value="24 / 28" delta="-2" positive={false} icon={Users} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <SectionCard title="Chiffre d'affaires — 7 derniers jours" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={REVENUE_DATA} barGap={4}>
              <CartesianGrid vertical={false} stroke="#F0F0F0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#A1A1AA" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#A1A1AA" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip cursor={{ fill: "#FAFAFA" }} contentStyle={{ borderRadius: 12, border: "1px solid #E5E5E5", fontSize: 12 }} />
              <Bar dataKey="chambres" stackId="a" fill={BRAND} name="Chambres" />
              <Bar dataKey="restauration" stackId="a" fill="#F4A6A6" name="Restauration" />
              <Bar dataKey="evenementiel" stackId="a" fill="#1A1A1A" radius={[4, 4, 0, 0]} name="Événementiel" />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Statut des chambres">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={48} outerRadius={70} paddingAngle={3}>
                  {pieData.map((d, i) => (
                    <Cell key={i} fill={d.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-[12px]">
                <span className="flex items-center gap-1.5 text-neutral-600">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.name}
                </span>
                <span className="font-semibold text-neutral-800">{d.value}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SectionCard title="Validations en attente" action={<Pill style={{ backgroundColor: "#FEF2F2", color: BRAND_DARK }}>{VALIDATIONS.length} en attente</Pill>}>
          <div className="space-y-3">
            {VALIDATIONS.map((v) => (
              <div key={v.id} className="flex items-center justify-between rounded-xl border border-neutral-100 px-3.5 py-2.5">
                <div>
                  <p className="flex items-center gap-1.5 text-[13px] font-medium text-neutral-800">
                    {v.urgent && <AlertTriangle size={13} style={{ color: BRAND }} />}
                    {v.label}
                  </p>
                  <p className="text-[11px] text-neutral-400">{v.requester}{v.amount ? ` · ${v.amount}` : ""}</p>
                </div>
                <div className="flex gap-1.5">
                  <button className="rounded-lg border border-neutral-200 px-2.5 py-1 text-[11px] font-semibold text-neutral-500 hover:bg-neutral-50">Refuser</button>
                  <button className="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white" style={{ backgroundColor: BRAND }}>Valider</button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Alertes stock & maintenance">
          <div className="space-y-3">
            {ALERTS.map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-xl border border-neutral-100 px-3.5 py-2.5">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: a.level === "high" ? "#FEF2F2" : "#FFFBEB", color: a.level === "high" ? BRAND_DARK : "#92400E" }}>
                  <AlertTriangle size={15} />
                </div>
                <p className="text-[13px] font-medium text-neutral-700">{a.label}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Plan                                                      */
/* ------------------------------------------------------------------ */
function PlanTab({ rooms, reservations, onUpdateRoom, notes, setNotes }) {
  const [filter, setFilter] = useState("tous");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [drawerTab, setDrawerTab] = useState("details");

  const filtered = rooms.filter((r) => (filter === "tous" || r.status === filter) && r.id.includes(query));
  const filters = [
    { id: "tous", label: "Toutes" },
    { id: "libre", label: "Libres" },
    { id: "occupee", label: "Occupées" },
    { id: "reservee", label: "Réservées" },
    { id: "nettoyage", label: "Nettoyage" },
  ];

  const currentRes = selected
    ? reservations.find((r) => r.roomId === selected.id && (r.status === "En cours" || r.status === "Confirmée"))
    : null;

  return (
    <div className="flex gap-6">
      <div className="min-w-0 flex-1">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className="rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors sm:px-3.5"
                style={filter === f.id ? { backgroundColor: INK, color: "white", borderColor: INK } : { backgroundColor: "white", color: "#52525B", borderColor: "#E4E4E7" }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5">
            <Search size={14} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="N° de chambre" className="w-full bg-transparent text-[13px] outline-none placeholder:text-neutral-400 sm:w-28" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
          {filtered.map((room) => {
            const s = STATUS[room.status];
            const isSelected = selected?.id === room.id;
            return (
              <button
                key={room.id}
                onClick={() => { setSelected(room); setDrawerTab("details"); }}
                className="rounded-2xl border p-4 text-left transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: s.bg, borderColor: isSelected ? INK : s.border, borderWidth: isSelected ? 2 : 1 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-neutral-900">{room.id}</span>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.dot }} />
                </div>
                <p className="mt-0.5 text-[11px] font-medium" style={{ color: s.text }}>{s.label}</p>
                <p className="mt-2 text-[11px] text-neutral-500">{room.type}</p>
                {room.guest && <p className="truncate text-[11px] font-medium text-neutral-700">{room.guest}</p>}
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <>
          <div onClick={() => setSelected(null)} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />
          <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-neutral-200 bg-white p-5 shadow-xl lg:sticky lg:top-6 lg:inset-x-auto lg:bottom-auto lg:z-auto lg:max-h-[calc(100vh-8rem)] lg:w-80 lg:flex-shrink-0 lg:rounded-2xl lg:shadow-sm">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-200 lg:hidden" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-2xl font-bold text-neutral-900">Chambre {selected.id}</p>
              <Pill style={{ backgroundColor: STATUS[selected.status].bg, color: STATUS[selected.status].text }}>{STATUS[selected.status].label}</Pill>
            </div>
            <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
          </div>

          <div className="mt-4 flex gap-1 rounded-xl bg-neutral-100 p-1">
            {[
              { id: "details", label: "Détails", icon: Info },
              { id: "history", label: "Historique", icon: History },
              { id: "notes", label: "Notes", icon: StickyNote },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setDrawerTab(t.id)}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold"
                style={drawerTab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.06)" } : { color: "#A1A1AA" }}
              >
                <t.icon size={12} /> {t.label}
              </button>
            ))}
          </div>

          {drawerTab === "details" && (
            <div className="mt-4 space-y-3 text-[13px]">
              <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Type</span><span className="font-semibold text-neutral-800">{selected.type}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Étage</span><span className="font-semibold text-neutral-800">{selected.floor}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Tarif / nuit</span><span className="font-semibold text-neutral-800">{fmt(selected.price)}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Capacité</span><span className="font-semibold text-neutral-800">{ROOM_TYPES[selected.type].capacity} pers.</span></div>
              {currentRes && (
                <>
                  <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Client</span><span className="font-semibold text-neutral-800">{currentRes.client}</span></div>
                  <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Arrivée</span><span className="font-semibold text-neutral-800">{fmtShort(currentRes.arrival)}</span></div>
                  <div className="flex justify-between border-b border-neutral-100 pb-2.5"><span className="text-neutral-400">Départ</span><span className="font-semibold text-neutral-800">{fmtShort(currentRes.departure)}</span></div>
                </>
              )}

              <div className="pt-2 space-y-2">
                {selected.status === "occupee" && (
                  <button
                    onClick={() => { onUpdateRoom(selected.id, "nettoyage"); setSelected({ ...selected, status: "nettoyage", guest: null }); }}
                    className="w-full rounded-xl px-3 py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: INK }}
                  >
                    Enregistrer le départ (check-out)
                  </button>
                )}
                {selected.status === "nettoyage" && (
                  <button
                    onClick={() => { onUpdateRoom(selected.id, "libre"); setSelected({ ...selected, status: "libre" }); }}
                    className="w-full rounded-xl px-3 py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: "#10B981" }}
                  >
                    Marquer comme nettoyée
                  </button>
                )}
                {selected.status === "reservee" && (
                  <button
                    onClick={() => { onUpdateRoom(selected.id, "occupee"); setSelected({ ...selected, status: "occupee" }); }}
                    className="w-full rounded-xl px-3 py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: BRAND }}
                  >
                    Enregistrer l'arrivée (check-in)
                  </button>
                )}
                {selected.status === "libre" && (
                  <button className="w-full rounded-xl px-3 py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: BRAND }}>
                    Créer une réservation
                  </button>
                )}
                <button className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">
                  Voir la facture
                </button>
              </div>
            </div>
          )}

          {drawerTab === "history" && (
            <div className="mt-4 space-y-2.5">
              {(HISTORY[selected.id] || []).length === 0 && (
                <p className="rounded-xl border border-dashed border-neutral-200 px-3 py-6 text-center text-[12px] text-neutral-400">
                  Aucun séjour antérieur enregistré pour cette chambre.
                </p>
              )}
              {(HISTORY[selected.id] || []).map((h, i) => (
                <div key={i} className="rounded-xl border border-neutral-100 px-3.5 py-2.5">
                  <p className="text-[13px] font-semibold text-neutral-800">{h.client}</p>
                  <p className="text-[11px] text-neutral-400">{h.arrival} → {h.departure}</p>
                  <p className="mt-1 text-[12px] font-medium text-neutral-600">{fmt(h.montant)}</p>
                </div>
              ))}
            </div>
          )}

          {drawerTab === "notes" && (
            <div className="mt-4">
              <textarea
                value={notes[selected.id] || ""}
                onChange={(e) => setNotes((prev) => ({ ...prev, [selected.id]: e.target.value }))}
                placeholder="Préférences client, consignes particulières, historique d'incidents…"
                className="h-40 w-full resize-none rounded-xl border border-neutral-200 p-3 text-[13px] outline-none focus:border-neutral-400"
              />
              <p className="mt-1.5 text-[11px] text-neutral-400">Visible par toute l'équipe réception.</p>
            </div>
          )}
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Calendrier                                                */
/* ------------------------------------------------------------------ */
function CalendrierTab({ rooms, reservations, today, weekOffset, setWeekOffset }) {
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, weekOffset * 14 + i));
  const [hovered, setHovered] = useState(null);

  const cellFor = (room, day) => {
    const dayEnd = addDays(day, 1);
    return reservations.find((r) => r.roomId === room.id && r.status !== "Annulée" && overlaps(r.arrival, r.departure, day, dayEnd));
  };
  const colorFor = (res) => {
    if (!res) return null;
    if (res.status === "En cours") return STATUS.occupee.dot;
    if (res.status === "Confirmée") return STATUS.reservee.dot;
    return "#D4D4D8";
  };

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-neutral-900">Planning des chambres</h3>
          <span className="text-[12px] text-neutral-400">{fmtShort(days[0])} — {fmtShort(days[13])}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setWeekOffset((w) => w - 1)} className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-50">
            <ChevronLeft size={14} />
          </button>
          <button onClick={() => setWeekOffset(0)} className="rounded-lg border border-neutral-200 px-2.5 py-1 text-[11px] font-semibold text-neutral-500 hover:bg-neutral-50">Aujourd'hui</button>
          <button onClick={() => setWeekOffset((w) => w + 1)} className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-50">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 pb-3 text-[11px] text-neutral-500">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS.occupee.dot }} /> En cours</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS.reservee.dot }} /> Confirmée</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-neutral-300" /> Terminée</span>
      </div>

      <div className="max-h-[520px] overflow-auto rounded-xl border border-neutral-100">
        <table className="w-full border-collapse text-[11px]">
          <thead className="sticky top-0 z-10 bg-white">
            <tr>
              <th className="sticky left-0 z-20 min-w-[84px] border-b border-r border-neutral-100 bg-white px-2 py-2 text-left font-semibold text-neutral-500">Chambre</th>
              {days.map((d, i) => {
                const isToday = weekOffset === 0 && i === 0;
                return (
                  <th key={i} className="min-w-[38px] border-b border-neutral-100 px-1 py-2 text-center font-medium" style={{ color: isToday ? BRAND : "#A1A1AA", backgroundColor: isToday ? "#FEF2F2" : "transparent" }}>
                    <div>{fmtWeekday(d)}</div>
                    <div className="font-semibold">{d.getDate()}</div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id}>
                <td className="sticky left-0 z-10 border-b border-r border-neutral-100 bg-white px-2 py-1.5 font-semibold text-neutral-700">
                  {room.id} <span className="font-normal text-neutral-400">· {room.type[0]}</span>
                </td>
                {days.map((d, i) => {
                  const res = cellFor(room, d);
                  const color = colorFor(res);
                  return (
                    <td key={i} className="border-b border-neutral-50 p-0.5 text-center">
                      <div
                        onMouseEnter={() => res && setHovered({ res, room })}
                        onMouseLeave={() => setHovered(null)}
                        className="h-6 rounded-md"
                        style={{ backgroundColor: color || "#FAFAFA" }}
                        title={res ? `${res.client} · ${fmtShort(res.arrival)} → ${fmtShort(res.departure)}` : ""}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hovered && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-2 text-[12px]">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colorFor(hovered.res) }} />
          <span className="font-semibold text-neutral-800">{hovered.res.client}</span>
          <span className="text-neutral-400">— Chambre {hovered.room.id} · {fmtShort(hovered.res.arrival)} → {fmtShort(hovered.res.departure)} · {fmt(hovered.res.montant)}</span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Réservations (liste)                                      */
/* ------------------------------------------------------------------ */
function ReservationsTab({ reservations, onOpenNew }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Toutes");

  const filtered = reservations
    .filter((r) => statusFilter === "Toutes" || r.status === statusFilter)
    .filter((r) => r.client.toLowerCase().includes(query.toLowerCase()) || r.roomId.includes(query))
    .sort((a, b) => a.arrival - b.arrival);

  return (
    <SectionCard
      title={`Réservations (${filtered.length})`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
            <Search size={12} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Client ou chambre" className="w-24 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-32" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[12px] text-neutral-600 outline-none">
            {["Toutes", "Confirmée", "En cours", "Terminée", "Annulée"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={onOpenNew} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BRAND }}>
            <Plus size={13} /> Nouvelle
          </button>
        </div>
      }
    >
      {/* Vue tableau — écrans moyens et grands */}
      <table className="hidden w-full text-left text-[13px] md:table">
        <thead>
          <tr className="border-b border-neutral-100 text-[11px] uppercase tracking-wide text-neutral-400">
            <th className="pb-2.5 font-semibold">Client</th>
            <th className="pb-2.5 font-semibold">Chambre</th>
            <th className="pb-2.5 font-semibold">Arrivée</th>
            <th className="pb-2.5 font-semibold">Départ</th>
            <th className="pb-2.5 font-semibold">Montant</th>
            <th className="pb-2.5 font-semibold">Statut</th>
            <th className="pb-2.5 font-semibold"></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r) => (
            <tr key={r.id} className="border-b border-neutral-50">
              <td className="py-3 font-medium text-neutral-800">{r.client}</td>
              <td className="text-neutral-600">{r.roomId} <span className="text-neutral-400">· {r.type}</span></td>
              <td className="text-neutral-600">{fmtShort(r.arrival)}</td>
              <td className="text-neutral-600">{fmtShort(r.departure)}</td>
              <td className="font-medium text-neutral-700">{fmt(r.montant)}</td>
              <td><Pill style={{ backgroundColor: RES_STATUS[r.status].bg, color: RES_STATUS[r.status].text }}>{r.status}</Pill></td>
              <td><button className="text-neutral-400 hover:text-neutral-700"><Eye size={15} /></button></td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={7} className="py-8 text-center text-[12px] text-neutral-400">Aucune réservation ne correspond à ces critères.</td></tr>
          )}
        </tbody>
      </table>

      {/* Vue cartes — petits écrans */}
      <div className="space-y-2.5 md:hidden">
        {filtered.map((r) => (
          <button key={r.id} className="w-full rounded-xl border border-neutral-100 p-3.5 text-left hover:border-neutral-200">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-neutral-800">{r.client}</p>
                <p className="text-[11px] text-neutral-400">Chambre {r.roomId} · {r.type}</p>
              </div>
              <Pill style={{ backgroundColor: RES_STATUS[r.status].bg, color: RES_STATUS[r.status].text }}>{r.status}</Pill>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[12px]">
              <span className="text-neutral-500">{fmtShort(r.arrival)} → {fmtShort(r.departure)}</span>
              <span className="font-semibold text-neutral-800">{fmt(r.montant)}</span>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-[12px] text-neutral-400">Aucune réservation ne correspond à ces critères.</p>
        )}
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Tarifs                                                    */
/* ------------------------------------------------------------------ */
function TarifsTab() {
  const [highSeason, setHighSeason] = useState(false);
  const factor = highSeason ? 1.15 : 1;

  return (
    <div className="space-y-5">
      <SectionCard
        title="Grille tarifaire"
        action={
          <label className="flex cursor-pointer items-center gap-2 text-[12px] font-medium text-neutral-600">
            Saison haute (+15%)
            <button
              onClick={() => setHighSeason((v) => !v)}
              className="relative h-5 w-9 rounded-full transition-colors"
              style={{ backgroundColor: highSeason ? BRAND : "#E4E4E7" }}
            >
              <span className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform" style={{ transform: highSeason ? "translateX(18px)" : "translateX(2px)" }} />
            </button>
          </label>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(ROOM_TYPES).map(([type, info]) => (
            <div key={type} className="rounded-2xl border border-neutral-200 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-neutral-900">{type}</p>
                <Tag size={14} className="text-neutral-300" />
              </div>
              <p className="mt-2 text-xl font-bold" style={{ color: BRAND }}>{fmt(info.price * factor)}<span className="text-[11px] font-normal text-neutral-400"> / nuit</span></p>
              <p className="mt-2 text-[12px] text-neutral-500">{info.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {info.amenities.map((a) => (
                  <span key={a} className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600">{a}</span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-neutral-400">Capacité : {info.capacity} personnes</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Suppléments disponibles">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {EXTRAS.map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-xl border border-neutral-100 px-3.5 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: "#FEF2F2", color: BRAND }}>
                <e.icon size={16} />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-neutral-800">{e.label}</p>
                <p className="text-[11px] text-neutral-400">{fmt(e.price)} {e.unit}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Check-in                                                  */
/* ------------------------------------------------------------------ */
function CheckinTab({ reservations, today, onCheckin }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [idVerified, setIdVerified] = useState(false);
  const [depositMethod, setDepositMethod] = useState("Espèces");
  const [depositAmount, setDepositAmount] = useState("20000");

  const arrivals = reservations
    .filter((r) => r.status === "Confirmée")
    .filter((r) => r.client.toLowerCase().includes(query.toLowerCase()) || r.roomId.includes(query))
    .sort((a, b) => a.arrival - b.arrival);

  const openPanel = (r) => {
    setOpen(r);
    setIdVerified(false);
    setDepositMethod("Espèces");
    setDepositAmount("20000");
  };

  return (
    <div className="flex gap-6">
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-neutral-500">{arrivals.length} arrivée{arrivals.length > 1 ? "s" : ""} confirmée{arrivals.length > 1 ? "s" : ""}</p>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5">
            <Search size={14} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Client ou chambre" className="w-full bg-transparent text-[13px] outline-none placeholder:text-neutral-400 sm:w-36" />
          </div>
        </div>

        <div className="space-y-2.5">
          {arrivals.map((r) => {
            const isToday = r.arrival.getTime() === today.getTime();
            return (
              <button key={r.id} onClick={() => openPanel(r)} className="flex w-full flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 text-left hover:border-neutral-300 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#FEF2F2", color: BRAND }}>
                    <LogIn size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-neutral-800">{r.client}</p>
                    <p className="text-[11px] text-neutral-400">Chambre {r.roomId} · {r.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-13 sm:pl-0">
                  {isToday && <Pill style={{ backgroundColor: "#FEF2F2", color: BRAND_DARK }}>Aujourd'hui</Pill>}
                  <span className="text-[12px] text-neutral-500">{fmtShort(r.arrival)} → {fmtShort(r.departure)}</span>
                  <span className="text-[13px] font-semibold text-neutral-800">{fmt(r.montant)}</span>
                </div>
              </button>
            );
          })}
          {arrivals.length === 0 && <p className="rounded-xl border border-dashed border-neutral-200 py-10 text-center text-[12px] text-neutral-400">Aucune arrivée confirmée pour le moment.</p>}
        </div>
      </div>

      {open && (
        <>
          <div onClick={() => setOpen(null)} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />
          <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-neutral-200 bg-white p-5 shadow-xl lg:sticky lg:top-6 lg:inset-x-auto lg:bottom-auto lg:z-auto lg:max-h-[calc(100vh-8rem)] lg:w-80 lg:flex-shrink-0 lg:rounded-2xl lg:shadow-sm">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-200 lg:hidden" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">Check-in</p>
                <p className="text-lg font-bold text-neutral-900">{open.client}</p>
                <p className="text-[12px] text-neutral-400">Chambre {open.roomId} · {open.type}</p>
              </div>
              <button onClick={() => setOpen(null)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
            </div>

            <div className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Arrivée</span><span className="font-semibold text-neutral-800">{fmtShort(open.arrival)}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Départ prévu</span><span className="font-semibold text-neutral-800">{fmtShort(open.departure)}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Montant du séjour</span><span className="font-semibold text-neutral-800">{fmt(open.montant)}</span></div>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-neutral-200 p-3">
              <input type="checkbox" checked={idVerified} onChange={(e) => setIdVerified(e.target.checked)} className="mt-0.5" />
              <span className="text-[12.5px] text-neutral-700">
                <span className="flex items-center gap-1.5 font-semibold text-neutral-800"><ShieldCheck size={13} /> Pièce d'identité vérifiée</span>
                Confirme que la fiche d'identification (papier ou digitale) a été contrôlée.
              </span>
            </label>

            <div className="mt-4">
              <label className="text-[12px] font-medium text-neutral-500">Dépôt de garantie</label>
              <div className="mt-1 flex gap-2">
                <input value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" />
                <select value={depositMethod} onChange={(e) => setDepositMethod(e.target.value)} className="rounded-lg border border-neutral-200 px-2 py-2 text-[12px] outline-none">
                  <option>Espèces</option>
                  <option>Carte bancaire</option>
                  <option>Mobile Money</option>
                </select>
              </div>
            </div>

            <button
              disabled={!idVerified}
              onClick={() => { onCheckin(open.id); setOpen(null); }}
              className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
              style={{ backgroundColor: BRAND }}
            >
              <KeyRound size={14} /> Enregistrer l'arrivée (check-in)
            </button>
            {!idVerified && <p className="mt-2 text-center text-[11px] text-neutral-400">Cochez la vérification de la pièce d'identité pour continuer.</p>}
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Check-out                                                 */
/* ------------------------------------------------------------------ */
function mockConsumptions(reservationId) {
  const seed = reservationId.charCodeAt(reservationId.length - 1);
  const options = [
    { label: "Bar — 2 cocktails signature", amount: 12000 },
    { label: "Restaurant — Plat du jour ×2", amount: 15000 },
    { label: "Cafétéria — Petit-déjeuner ×3", amount: 6000 },
    { label: "Blanchisserie", amount: 4500 },
    { label: "Minibar", amount: 3000 },
  ];
  const picked = [options[seed % options.length], options[(seed + 2) % options.length]];
  return picked.filter((v, i, arr) => arr.findIndex((x) => x.label === v.label) === i);
}

function CheckoutTab({ reservations, today, onCheckout }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [method, setMethod] = useState("Carte bancaire");

  const departures = reservations
    .filter((r) => r.status === "En cours")
    .filter((r) => r.client.toLowerCase().includes(query.toLowerCase()) || r.roomId.includes(query))
    .sort((a, b) => a.departure - b.departure);

  const consumptions = open ? mockConsumptions(open.id) : [];
  const consumptionsTotal = consumptions.reduce((s, c) => s + c.amount, 0);
  const total = open ? open.montant + consumptionsTotal : 0;

  const openPanel = (r) => { setOpen(r); setMethod("Carte bancaire"); };

  return (
    <div className="flex gap-6">
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-neutral-500">{departures.length} séjour{departures.length > 1 ? "s" : ""} en cours</p>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5">
            <Search size={14} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Client ou chambre" className="w-full bg-transparent text-[13px] outline-none placeholder:text-neutral-400 sm:w-36" />
          </div>
        </div>

        <div className="space-y-2.5">
          {departures.map((r) => {
            const isToday = r.departure.getTime() === today.getTime();
            return (
              <button key={r.id} onClick={() => openPanel(r)} className="flex w-full flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 text-left hover:border-neutral-300 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#F5F3FF", color: "#7C3AED" }}>
                    <LogOut size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-neutral-800">{r.client}</p>
                    <p className="text-[11px] text-neutral-400">Chambre {r.roomId} · {r.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-13 sm:pl-0">
                  {isToday && <Pill style={{ backgroundColor: "#F5F3FF", color: "#5B21B6" }}>Aujourd'hui</Pill>}
                  <span className="text-[12px] text-neutral-500">Départ {fmtShort(r.departure)}</span>
                </div>
              </button>
            );
          })}
          {departures.length === 0 && <p className="rounded-xl border border-dashed border-neutral-200 py-10 text-center text-[12px] text-neutral-400">Aucun séjour en cours actuellement.</p>}
        </div>
      </div>

      {open && (
        <>
          <div onClick={() => setOpen(null)} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />
          <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-neutral-200 bg-white p-5 shadow-xl lg:sticky lg:top-6 lg:inset-x-auto lg:bottom-auto lg:z-auto lg:max-h-[calc(100vh-8rem)] lg:w-80 lg:flex-shrink-0 lg:rounded-2xl lg:shadow-sm">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-200 lg:hidden" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">Check-out</p>
                <p className="text-lg font-bold text-neutral-900">{open.client}</p>
                <p className="text-[12px] text-neutral-400">Chambre {open.roomId} · {open.type}</p>
              </div>
              <button onClick={() => setOpen(null)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
            </div>

            <div className="mt-4 space-y-2 text-[13px]">
              <div className="flex justify-between text-neutral-500"><span>Séjour ({nightsBetween(open.arrival, open.departure)} nuits)</span><span className="font-medium text-neutral-700">{fmt(open.montant)}</span></div>
              {consumptions.map((c, i) => (
                <div key={i} className="flex justify-between text-neutral-500"><span>{c.label}</span><span className="font-medium text-neutral-700">{fmt(c.amount)}</span></div>
              ))}
              <div className="flex justify-between border-t border-neutral-200 pt-2 text-[14px] font-bold text-neutral-900"><span>Total à régler</span><span>{fmt(total)}</span></div>
            </div>

            <div className="mt-4">
              <label className="text-[12px] font-medium text-neutral-500">Moyen de paiement</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400">
                <option>Carte bancaire</option>
                <option>Espèces</option>
                <option>Mobile Money</option>
                <option>Virement</option>
              </select>
            </div>

            <button
              onClick={() => { onCheckout(open.id, total); setOpen(null); }}
              className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold text-white"
              style={{ backgroundColor: BRAND }}
            >
              <Wallet size={14} /> Encaisser et générer la facture
            </button>
            <p className="mt-2 text-center text-[11px] text-neutral-400">La chambre passera automatiquement en statut « Nettoyage ».</p>
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CHAMBRES — Module principal (onglets internes)                       */
/* ------------------------------------------------------------------ */
function ChambresModule({ rooms, reservations, onUpdateRoom, notes, setNotes, today, openNewReservation, onCheckin, onCheckout }) {
  const [tab, setTab] = useState("plan");
  const [weekOffset, setWeekOffset] = useState(0);

  const tabs = [
    { id: "plan", label: "Plan des chambres", icon: Grid3x3 },
    { id: "checkin", label: "Check-in", icon: LogIn },
    { id: "checkout", label: "Check-out", icon: LogOut },
    { id: "calendrier", label: "Calendrier", icon: CalendarDays },
    { id: "reservations", label: "Réservations", icon: Table2 },
    { id: "tarifs", label: "Tarifs & suppléments", icon: Tag },
  ];

  return (
    <div>
      <div className="mb-5 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-1 rounded-xl bg-neutral-100 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors sm:px-3.5"
              style={tab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.08)" } : { color: "#71717A" }}
            >
              <t.icon size={14} style={{ color: tab === t.id ? BRAND : "#A1A1AA" }} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "plan" && <PlanTab rooms={rooms} reservations={reservations} onUpdateRoom={onUpdateRoom} notes={notes} setNotes={setNotes} />}
      {tab === "checkin" && <CheckinTab reservations={reservations} today={today} onCheckin={onCheckin} />}
      {tab === "checkout" && <CheckoutTab reservations={reservations} today={today} onCheckout={onCheckout} />}
      {tab === "calendrier" && <CalendrierTab rooms={rooms} reservations={reservations} today={today} weekOffset={weekOffset} setWeekOffset={setWeekOffset} />}
      {tab === "reservations" && <ReservationsTab reservations={reservations} onOpenNew={openNewReservation} />}
      {tab === "tarifs" && <TarifsTab />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLIENTS — Fiches clients                                             */
/* ------------------------------------------------------------------ */
function FichesClientsTab({ clients }) {
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState(null);
  const filtered = clients.filter(
    (c) => `${c.prenom} ${c.nom}`.toLowerCase().includes(query.toLowerCase()) || c.telephone.includes(query)
  );

  return (
    <div className="space-y-4">
      <SectionCard
        title={`Fiches clients (${filtered.length})`}
        action={
          <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
            <Search size={12} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nom ou téléphone" className="w-28 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-40" />
          </div>
        }
      >
        <table className="hidden w-full text-left text-[13px] md:table">
          <thead>
            <tr className="border-b border-neutral-100 text-[11px] uppercase tracking-wide text-neutral-400">
              <th className="pb-2.5 font-semibold">Client</th>
              <th className="pb-2.5 font-semibold">Téléphone</th>
              <th className="pb-2.5 font-semibold">Nationalité</th>
              <th className="pb-2.5 font-semibold">Séjours</th>
              <th className="pb-2.5 font-semibold">Segment</th>
              <th className="pb-2.5 font-semibold"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-neutral-50">
                <td className="py-3 font-medium text-neutral-800">{c.prenom} {c.nom}</td>
                <td className="text-neutral-600">{c.telephone}</td>
                <td className="text-neutral-600">{c.nationalite}</td>
                <td className="text-neutral-600">{c.sejours}</td>
                <td><Pill style={{ backgroundColor: SEGMENT_STYLE[c.segment].bg, color: SEGMENT_STYLE[c.segment].text }}>{c.segment}</Pill></td>
                <td><button onClick={() => setViewing(c)} className="text-neutral-400 hover:text-neutral-700"><Eye size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="space-y-2.5 md:hidden">
          {filtered.map((c) => (
            <button key={c.id} onClick={() => setViewing(c)} className="w-full rounded-xl border border-neutral-100 p-3.5 text-left hover:border-neutral-200">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-neutral-800">{c.prenom} {c.nom}</p>
                  <p className="text-[11px] text-neutral-400">{c.telephone}</p>
                </div>
                <Pill style={{ backgroundColor: SEGMENT_STYLE[c.segment].bg, color: SEGMENT_STYLE[c.segment].text }}>{c.segment}</Pill>
              </div>
              <p className="mt-2 text-[12px] text-neutral-500">{c.nationalite} · {c.sejours} séjour{c.sejours > 1 ? "s" : ""}</p>
            </button>
          ))}
          {filtered.length === 0 && <p className="py-8 text-center text-[12px] text-neutral-400">Aucun client ne correspond à cette recherche.</p>}
        </div>
      </SectionCard>

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="text-lg font-bold text-neutral-900">{viewing.prenom} {viewing.nom}</p>
                <Pill style={{ backgroundColor: SEGMENT_STYLE[viewing.segment].bg, color: SEGMENT_STYLE[viewing.segment].text }}>{viewing.segment}</Pill>
              </div>
              <button onClick={() => setViewing(null)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
            </div>
            <div className="space-y-2.5 text-[13px]">
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Téléphone</span><span className="font-semibold text-neutral-800">{viewing.telephone}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Email</span><span className="font-semibold text-neutral-800">{viewing.email}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Nationalité</span><span className="font-semibold text-neutral-800">{viewing.nationalite}</span></div>
              <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Séjours effectués</span><span className="font-semibold text-neutral-800">{viewing.sejours}</span></div>
            </div>
            <div className="mt-5 flex gap-2">
              <a href={`tel:${viewing.telephone.replace(/\s/g, "")}`} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-neutral-200 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">
                <Phone size={14} /> Appeler
              </a>
              <a href={`https://wa.me/${viewing.telephone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: "#25D366" }}>
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLIENTS — Identification digitale (lien / QR code)                   */
/* ------------------------------------------------------------------ */
function IdentificationTab({ sheets, onGenerate, onComplete }) {
  const [open, setOpen] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState("");
  const [ref, setRef] = useState("");

  const submitNew = () => {
    if (!name.trim()) return;
    onGenerate({ client: name, ref: ref || "—" });
    setName("");
    setRef("");
    setShowNew(false);
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title={`Fiches d'identification (${sheets.length})`}
        action={
          <button onClick={() => setShowNew(true)} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BRAND }}>
            <UserPlus size={13} /> Générer une fiche
          </button>
        }
      >
        <p className="mb-4 text-[12px] text-neutral-400">
          Envoyez un lien ou un QR code au client pour qu'il renseigne lui-même sa pièce d'identité depuis son téléphone — plus besoin de formulaire papier à la réception.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {sheets.map((s) => {
            const isComplete = s.status === "complete";
            return (
              <button key={s.id} onClick={() => setOpen(s)} className="rounded-2xl border border-neutral-200 p-4 text-left hover:border-neutral-300">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-neutral-800">{s.client}</p>
                    <p className="text-[11px] text-neutral-400">{s.ref}</p>
                  </div>
                  <Pill style={isComplete ? { backgroundColor: STATUS.libre.bg, color: STATUS.libre.text } : { backgroundColor: STATUS.reservee.bg, color: STATUS.reservee.text }}>
                    {isComplete ? "Complétée" : "En attente"}
                  </Pill>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-neutral-400"><QrCode size={12} /> Lien envoyé le {s.createdAt}</p>
              </button>
            );
          })}
          {sheets.length === 0 && <p className="col-span-full py-8 text-center text-[12px] text-neutral-400">Aucune fiche d'identification pour le moment.</p>}
        </div>
      </SectionCard>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-neutral-900">Générer une fiche</h3>
              <button onClick={() => setShowNew(false)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[12px] font-medium text-neutral-500">Nom du client</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Ex. Sami Ben Ali" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-neutral-500">Référence (chambre / réservation)</label>
                <input value={ref} onChange={(e) => setRef(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Ex. Chambre 205" />
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setShowNew(false)} className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">Annuler</button>
              <button onClick={submitNew} className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold text-white" style={{ backgroundColor: BRAND }}>Générer le lien</button>
            </div>
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="text-base font-bold text-neutral-900">{open.client}</p>
                <p className="text-[12px] text-neutral-400">{open.ref}</p>
              </div>
              <button onClick={() => setOpen(null)} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
            </div>

            {open.status !== "complete" && (
              <>
                <div className="flex flex-col items-center gap-3 rounded-xl bg-neutral-50 p-5">
                  <QrCodeVisual value={`https://hotelsuite.app/id/${open.token}`} />
                  <p className="text-center text-[11px] text-neutral-400">
                    À faire scanner par le client pour qu'il renseigne lui-même sa fiche d'identification depuis son téléphone.
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2">
                  <Link2 size={13} className="flex-shrink-0 text-neutral-400" />
                  <span className="truncate text-[12px] text-neutral-600">https://hotelsuite.app/id/{open.token}</span>
                  <button onClick={() => copyToClipboard(`https://hotelsuite.app/id/${open.token}`)} className="ml-auto flex-shrink-0 text-neutral-400 hover:text-neutral-700">
                    <Copy size={14} />
                  </button>
                </div>
                <button
                  onClick={() => { onComplete(open.id); setOpen(null); }}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  <ClipboardCheck size={14} /> Simuler la réception de la fiche
                </button>
              </>
            )}

            {open.status === "complete" && open.piece && (
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Type de pièce</span><span className="font-semibold text-neutral-800">{open.piece.type}</span></div>
                <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Numéro</span><span className="font-semibold text-neutral-800">{open.piece.numero}</span></div>
                <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Date de naissance</span><span className="font-semibold text-neutral-800">{open.piece.naissance}</span></div>
                <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Nationalité</span><span className="font-semibold text-neutral-800">{open.piece.nationalite}</span></div>
                <div className="flex justify-between border-b border-neutral-100 pb-2"><span className="text-neutral-400">Adresse</span><span className="font-semibold text-neutral-800">{open.piece.adresse}</span></div>
                <div className="mt-2 flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px]" style={{ backgroundColor: "#ECFDF5", color: "#047857" }}>
                  <CheckCircle2 size={14} /> Fiche complétée et vérifiée
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLIENTS — Prospection                                                */
/* ------------------------------------------------------------------ */
function ProspectionTab({ prospects, onAdd, onStatusChange }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [query, setQuery] = useState("");

  const canAdd = nom.trim() && prenom.trim() && telephone.trim();
  const submit = () => {
    if (!canAdd) return;
    onAdd({ nom, prenom, telephone });
    setNom("");
    setPrenom("");
    setTelephone("");
  };

  const filtered = prospects.filter((p) => `${p.prenom} ${p.nom}`.toLowerCase().includes(query.toLowerCase()) || p.telephone.includes(query));

  return (
    <div className="space-y-5">
      <SectionCard title="Nouveau prospect">
        <p className="mb-3 text-[12px] text-neutral-400">Fiche de renseignements rapide — un appel entrant, un contact salon, une recommandation…</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Nom</label>
            <input value={nom} onChange={(e) => setNom(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Koffi" />
          </div>
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Prénom</label>
            <input value={prenom} onChange={(e) => setPrenom(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Yves" />
          </div>
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Téléphone (appel & WhatsApp)</label>
            <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="+225 07 00 00 00 00" />
          </div>
        </div>
        <button onClick={submit} disabled={!canAdd} className="mt-3 flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold text-white disabled:opacity-40" style={{ backgroundColor: BRAND }}>
          <UserPlus size={14} /> Ajouter le prospect
        </button>
      </SectionCard>

      <SectionCard
        title={`Prospects (${filtered.length})`}
        action={
          <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
            <Search size={12} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nom ou téléphone" className="w-28 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-40" />
          </div>
        }
      >
        <div className="space-y-2.5">
          {filtered.map((p) => (
            <div key={p.id} className="flex flex-col gap-3 rounded-xl border border-neutral-100 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-neutral-800">{p.prenom} {p.nom}</p>
                <p className="text-[11px] text-neutral-400">{p.telephone} · {p.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={p.status}
                  onChange={(e) => onStatusChange(p.id, e.target.value)}
                  className="rounded-lg border border-neutral-200 bg-white px-2 py-1.5 text-[11px] font-semibold outline-none"
                  style={{ color: PROSPECT_STATUS_STYLE[p.status].text }}
                >
                  {["Nouveau", "Contacté", "Converti"].map((s) => <option key={s}>{s}</option>)}
                </select>
                <a href={`tel:${p.telephone.replace(/\s/g, "")}`} className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-50" title="Appeler">
                  <Phone size={14} />
                </a>
                <a href={`https://wa.me/${p.telephone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white" style={{ backgroundColor: "#25D366" }} title="WhatsApp">
                  <MessageCircle size={14} />
                </a>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p className="py-8 text-center text-[12px] text-neutral-400">Aucun prospect enregistré.</p>}
        </div>
      </SectionCard>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLIENTS — Module principal (onglets internes)                        */
/* ------------------------------------------------------------------ */
function ClientsModule({ clients, sheets, onGenerateSheet, onCompleteSheet, prospects, onAddProspect, onProspectStatus }) {
  const [tab, setTab] = useState("fiches");
  const tabs = [
    { id: "fiches", label: "Fiches clients", icon: Contact },
    { id: "identification", label: "Identification digitale", icon: QrCode },
    { id: "prospection", label: "Prospection", icon: UserPlus },
  ];

  return (
    <div>
      <div className="mb-5 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-1 rounded-xl bg-neutral-100 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors sm:px-3.5"
              style={tab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.08)" } : { color: "#71717A" }}
            >
              <t.icon size={14} style={{ color: tab === t.id ? BRAND : "#A1A1AA" }} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "fiches" && <FichesClientsTab clients={clients} />}
      {tab === "identification" && <IdentificationTab sheets={sheets} onGenerate={onGenerateSheet} onComplete={onCompleteSheet} />}
      {tab === "prospection" && <ProspectionTab prospects={prospects} onAdd={onAddProspect} onStatusChange={onProspectStatus} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ADMINISTRATION — Utilisateurs                                        */
/* ------------------------------------------------------------------ */
const USER_STATUS_STYLE = {
  "Actif": { bg: "#ECFDF5", text: "#047857" },
  "Inactif": { bg: "#F4F4F5", text: "#71717A" },
};

function NewUserModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(ROLES_LIST[0]);
  const canSubmit = name.trim() && email.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-neutral-900">Nouvel utilisateur</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Nom complet</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Ex. Konan Yao" />
          </div>
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="prenom.nom@residencesouad.ci" />
          </div>
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Rôle</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400">
              {ROLES_LIST.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">Annuler</button>
          <button
            disabled={!canSubmit}
            onClick={() => { onCreate({ name, email, role }); onClose(); }}
            className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
            style={{ backgroundColor: BRAND }}
          >
            Créer le compte
          </button>
        </div>
      </div>
    </div>
  );
}

function UtilisateursTab({ users, onToggleStatus, onCreateUser }) {
  const [query, setQuery] = useState("");
  const [showNew, setShowNew] = useState(false);
  const filtered = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()));

  return (
    <SectionCard
      title={`Utilisateurs (${filtered.length})`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
            <Search size={12} className="text-neutral-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nom ou email" className="w-28 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-36" />
          </div>
          <button onClick={() => setShowNew(true)} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BRAND }}>
            <UserPlus size={13} /> Nouvel utilisateur
          </button>
        </div>
      }
    >
      <table className="hidden w-full text-left text-[13px] md:table">
        <thead>
          <tr className="border-b border-neutral-100 text-[11px] uppercase tracking-wide text-neutral-400">
            <th className="pb-2.5 font-semibold">Utilisateur</th>
            <th className="pb-2.5 font-semibold">Rôle</th>
            <th className="pb-2.5 font-semibold">Dernière connexion</th>
            <th className="pb-2.5 font-semibold">Statut</th>
            <th className="pb-2.5 font-semibold"></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((u) => (
            <tr key={u.id} className="border-b border-neutral-50">
              <td className="py-3">
                <p className="font-medium text-neutral-800">{u.name}</p>
                <p className="text-[11px] text-neutral-400">{u.email}</p>
              </td>
              <td className="text-neutral-600">{u.roles.join(", ")}</td>
              <td className="text-neutral-500">{u.lastLogin}</td>
              <td><Pill style={{ backgroundColor: USER_STATUS_STYLE[u.status].bg, color: USER_STATUS_STYLE[u.status].text }}>{u.status}</Pill></td>
              <td>
                <button onClick={() => onToggleStatus(u.id)} className="flex items-center gap-1 text-[11px] font-semibold text-neutral-500 hover:text-neutral-800">
                  {u.status === "Actif" ? <ToggleRight size={22} style={{ color: BRAND }} /> : <ToggleLeft size={22} className="text-neutral-300" />}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-2.5 md:hidden">
        {filtered.map((u) => (
          <div key={u.id} className="rounded-xl border border-neutral-100 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-neutral-800">{u.name}</p>
                <p className="truncate text-[11px] text-neutral-400">{u.email}</p>
              </div>
              <button onClick={() => onToggleStatus(u.id)}>
                {u.status === "Actif" ? <ToggleRight size={24} style={{ color: BRAND }} /> : <ToggleLeft size={24} className="text-neutral-300" />}
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span className="text-neutral-500">{u.roles.join(", ")}</span>
              <Pill style={{ backgroundColor: USER_STATUS_STYLE[u.status].bg, color: USER_STATUS_STYLE[u.status].text }}>{u.status}</Pill>
            </div>
          </div>
        ))}
      </div>

      {showNew && <NewUserModal onClose={() => setShowNew(false)} onCreate={onCreateUser} />}
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* ADMINISTRATION — Rôles & permissions                                 */
/* ------------------------------------------------------------------ */
function RolesPermissionsTab() {
  const [role, setRole] = useState(ROLES_LIST[0]);
  const [perms, setPerms] = useState(() => JSON.parse(JSON.stringify(PERMISSIONS_BY_ROLE)));

  const toggle = (mod, action) => {
    setPerms((prev) => {
      const current = prev[role][mod] || [];
      const next = current.includes(action) ? current.filter((a) => a !== action) : [...current, action];
      return { ...prev, [role]: { ...prev[role], [mod]: next } };
    });
  };

  const modules = Object.keys(perms[role]);

  return (
    <SectionCard
      title="Rôles & permissions"
      action={
        <select value={role} onChange={(e) => setRole(e.target.value)} className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[12px] font-semibold text-neutral-700 outline-none">
          {ROLES_LIST.map((r) => <option key={r}>{r}</option>)}
        </select>
      }
    >
      <p className="mb-4 text-[12px] text-neutral-400">Cochez les actions autorisées pour le rôle « {role} ». Les changements s'appliquent uniquement à Résidence Souad.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-neutral-100 text-[10.5px] uppercase tracking-wide text-neutral-400">
              <th className="pb-2.5 pr-3 font-semibold">Module</th>
              {PERM_ACTIONS.map((a) => <th key={a} className="pb-2.5 px-2 text-center font-semibold">{a}</th>)}
            </tr>
          </thead>
          <tbody>
            {modules.map((mod, i) => (
              <tr key={mod} className={i % 2 === 1 ? "bg-neutral-50" : ""}>
                <td className="py-2 pr-3 font-medium text-neutral-700">{mod}</td>
                {PERM_ACTIONS.map((a) => {
                  const granted = (perms[role][mod] || []).includes(a);
                  return (
                    <td key={a} className="px-2 py-2 text-center">
                      <button
                        onClick={() => toggle(mod, a)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border"
                        style={granted ? { backgroundColor: BRAND, borderColor: BRAND } : { backgroundColor: "white", borderColor: "#E4E4E7" }}
                      >
                        {granted && <CheckCircle2 size={13} color="white" />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-[11px] text-neutral-400">
        <Info size={12} /> V=Voir · C=Créer · M=Modifier · S=Supprimer · Va=Valider · Ex=Exporter · Ap=Approuver
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* ADMINISTRATION — Journal d'audit                                     */
/* ------------------------------------------------------------------ */
function AuditLogTab({ logs }) {
  const [query, setQuery] = useState("");
  const filtered = logs.filter(
    (l) => l.user.toLowerCase().includes(query.toLowerCase()) || l.action.toLowerCase().includes(query.toLowerCase()) || l.entity.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SectionCard
      title={`Journal d'audit (${filtered.length})`}
      action={
        <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
          <Search size={12} className="text-neutral-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Utilisateur, action…" className="w-32 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-44" />
        </div>
      }
    >
      <div className="space-y-2.5">
        {filtered.map((l) => (
          <div key={l.id} className="flex items-start gap-3 rounded-xl border border-neutral-100 p-3.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#F4F4F5", color: "#52525B" }}>
              <History size={15} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="text-[13px] font-semibold text-neutral-800">{l.action} <span className="font-normal text-neutral-400">— {l.entity}</span></p>
                <span className="text-[11px] text-neutral-400">{l.when}</span>
              </div>
              <p className="text-[12px] text-neutral-500">{l.detail}</p>
              <p className="mt-0.5 text-[11px] text-neutral-400">Par {l.user}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="py-8 text-center text-[12px] text-neutral-400">Aucune entrée ne correspond à cette recherche.</p>}
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* ADMINISTRATION — Module principal                                    */
/* ------------------------------------------------------------------ */
function AdministrationModule({ users, onToggleUserStatus, onCreateUser, logs }) {
  const [tab, setTab] = useState("utilisateurs");
  const tabs = [
    { id: "utilisateurs", label: "Utilisateurs", icon: Users },
    { id: "roles", label: "Rôles & permissions", icon: ListChecks },
    { id: "audit", label: "Journal d'audit", icon: History },
  ];
  return (
    <div>
      <div className="mb-5 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-1 rounded-xl bg-neutral-100 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors"
              style={tab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.08)" } : { color: "#71717A" }}
            >
              <t.icon size={14} style={{ color: tab === t.id ? BRAND : "#A1A1AA" }} />
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {tab === "utilisateurs" && <UtilisateursTab users={users} onToggleStatus={onToggleUserStatus} onCreateUser={onCreateUser} />}
      {tab === "roles" && <RolesPermissionsTab />}
      {tab === "audit" && <AuditLogTab logs={logs} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FOURNISSEURS — Liste                                                 */
/* ------------------------------------------------------------------ */
function FournisseursListTab({ suppliers }) {
  const [query, setQuery] = useState("");
  const filtered = suppliers.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.category.toLowerCase().includes(query.toLowerCase()));
  return (
    <SectionCard
      title={`Fournisseurs (${filtered.length})`}
      action={
        <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5">
          <Search size={12} className="text-neutral-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nom ou catégorie" className="w-28 bg-transparent text-[12px] outline-none placeholder:text-neutral-400 sm:w-40" />
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} className="rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-neutral-800">{s.name}</p>
                <p className="text-[11px] text-neutral-400">{s.category}</p>
              </div>
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#FEF2F2", color: BRAND }}>
                <Truck size={16} />
              </div>
            </div>
            <div className="mt-3 space-y-1 text-[12px] text-neutral-500">
              <p>{s.contact}</p>
              <p>{s.phone}</p>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
              <span className="text-[11px] text-neutral-400">{s.orders} commande{s.orders > 1 ? "s" : ""}</span>
              <div className="flex gap-2">
                <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-50"><Phone size={13} /></a>
                <a href={`https://wa.me/${s.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex h-7 w-7 items-center justify-center rounded-lg text-white" style={{ backgroundColor: "#25D366" }}><MessageCircle size={13} /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* FOURNISSEURS — Bons de commande                                      */
/* ------------------------------------------------------------------ */
function NewPurchaseOrderModal({ onClose, suppliers, thresholds, onCreate }) {
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id || "");
  const [requester, setRequester] = useState("");
  const [items, setItems] = useState([{ label: "", qty: 1, unitPrice: 0 }]);

  const total = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const role = requiredRoleFor(total, thresholds);
  const canSubmit = supplierId && requester.trim() && items.some((i) => i.label.trim() && i.qty > 0);

  const updateItem = (idx, field, value) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it)));
  };
  const addItem = () => setItems((prev) => [...prev, { label: "", qty: 1, unitPrice: 0 }]);
  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-neutral-900">Nouveau bon de commande</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
        </div>

        <div className="space-y-3.5">
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Fournisseur</label>
            <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400">
              {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.category}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Demandeur</label>
            <input value={requester} onChange={(e) => setRequester(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" placeholder="Ex. Moussa Diarra (Cuisine)" />
          </div>

          <div>
            <label className="text-[12px] font-medium text-neutral-500">Articles</label>
            <div className="mt-1.5 space-y-2">
              {items.map((it, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <input value={it.label} onChange={(e) => updateItem(idx, "label", e.target.value)} placeholder="Article" className="flex-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12.5px] outline-none focus:border-neutral-400" />
                  <input type="number" min="1" value={it.qty} onChange={(e) => updateItem(idx, "qty", Number(e.target.value))} className="w-14 rounded-lg border border-neutral-200 px-2 py-1.5 text-[12.5px] outline-none focus:border-neutral-400" />
                  <input type="number" min="0" value={it.unitPrice} onChange={(e) => updateItem(idx, "unitPrice", Number(e.target.value))} placeholder="P.U." className="w-20 rounded-lg border border-neutral-200 px-2 py-1.5 text-[12.5px] outline-none focus:border-neutral-400" />
                  <button onClick={() => removeItem(idx)} disabled={items.length === 1} className="text-neutral-400 hover:text-neutral-700 disabled:opacity-30"><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
            <button onClick={addItem} className="mt-2 flex items-center gap-1 text-[12px] font-semibold" style={{ color: BRAND }}>
              <Plus size={13} /> Ajouter un article
            </button>
          </div>

          <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-3 text-[12px]">
            <div className="flex justify-between text-[14px] font-bold text-neutral-900"><span>Total</span><span>{fmt(total)}</span></div>
            <div className="mt-1.5 flex items-center gap-1.5 text-neutral-500">
              <ShieldCheck size={13} />
              Validation requise : <span className="font-semibold text-neutral-800">{role}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">Annuler</button>
          <button
            disabled={!canSubmit}
            onClick={() => { onCreate({ supplierId, requester, items, total, role }); onClose(); }}
            className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
            style={{ backgroundColor: BRAND }}
          >
            Envoyer pour validation
          </button>
        </div>
      </div>
    </div>
  );
}

function BonsCommandeTab({ purchaseOrders, suppliers, thresholds, onCreate }) {
  const [showNew, setShowNew] = useState(false);
  const supplierName = (id) => suppliers.find((s) => s.id === id)?.name || "—";

  return (
    <SectionCard
      title={`Bons de commande (${purchaseOrders.length})`}
      action={
        <button onClick={() => setShowNew(true)} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BRAND }}>
          <Plus size={13} /> Nouveau bon
        </button>
      }
    >
      <div className="space-y-2.5">
        {purchaseOrders.map((po) => {
          const total = po.items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
          return (
            <div key={po.id} className="rounded-xl border border-neutral-100 p-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold text-neutral-800">{po.id} — {supplierName(po.supplierId)}</p>
                  <p className="text-[11px] text-neutral-400">{po.requester} · {po.createdAt}</p>
                </div>
                <Pill style={{ backgroundColor: PO_STATUS_STYLE[po.status].bg, color: PO_STATUS_STYLE[po.status].text }}>{po.status}</Pill>
              </div>
              <div className="mt-2 space-y-0.5 text-[12px] text-neutral-500">
                {po.items.map((it, i) => <p key={i}>{it.qty} × {it.label} — {fmt(it.qty * it.unitPrice)}</p>)}
              </div>
              <p className="mt-2 text-right text-[13px] font-bold text-neutral-900">{fmt(total)}</p>
            </div>
          );
        })}
        {purchaseOrders.length === 0 && <p className="py-8 text-center text-[12px] text-neutral-400">Aucun bon de commande pour le moment.</p>}
      </div>

      {showNew && <NewPurchaseOrderModal onClose={() => setShowNew(false)} suppliers={suppliers} thresholds={thresholds} onCreate={onCreate} />}
    </SectionCard>
  );
}

function FournisseursModule({ suppliers, purchaseOrders, thresholds, onCreatePO }) {
  const [tab, setTab] = useState("fournisseurs");
  const tabs = [
    { id: "fournisseurs", label: "Fournisseurs", icon: Truck },
    { id: "commandes", label: "Bons de commande", icon: ShoppingCart },
  ];
  return (
    <div>
      <div className="mb-5 flex gap-1 rounded-xl bg-neutral-100 p-1" style={{ width: "fit-content" }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors"
            style={tab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.08)" } : { color: "#71717A" }}>
            <t.icon size={14} style={{ color: tab === t.id ? BRAND : "#A1A1AA" }} />
            {t.label}
          </button>
        ))}
      </div>
      {tab === "fournisseurs" && <FournisseursListTab suppliers={suppliers} />}
      {tab === "commandes" && <BonsCommandeTab purchaseOrders={purchaseOrders} suppliers={suppliers} thresholds={thresholds} onCreate={onCreatePO} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* VALIDATIONS — Demandes en attente                                    */
/* ------------------------------------------------------------------ */
function ValidationsPendingTab({ validations, onDecide }) {
  const pending = validations.filter((v) => v.status === "En attente");
  const history = validations.filter((v) => v.status !== "En attente");

  return (
    <div className="space-y-5">
      <SectionCard title={`En attente de validation (${pending.length})`}>
        <div className="space-y-3">
          {pending.map((v) => (
            <div key={v.id} className="rounded-xl border border-neutral-100 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold text-neutral-800">
                    <AlertTriangle size={13} style={{ color: BRAND }} />
                    {v.type} {v.reference} — {v.supplier}
                  </p>
                  <p className="text-[11px] text-neutral-400">Demandé par {v.requester} · {v.createdAt}</p>
                </div>
                <span className="text-[15px] font-bold text-neutral-900">{fmt(v.amount)}</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[12px] text-neutral-500">
                <ShieldCheck size={13} /> Validation requise au niveau : <span className="font-semibold text-neutral-800">{v.requiredRole}</span>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button onClick={() => onDecide(v.id, "Rejetée")} className="rounded-lg border border-neutral-200 px-3.5 py-1.5 text-[12px] font-semibold text-neutral-500 hover:bg-neutral-50">Rejeter</button>
                <button onClick={() => onDecide(v.id, "Approuvée")} className="rounded-lg px-3.5 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BRAND }}>Approuver</button>
              </div>
            </div>
          ))}
          {pending.length === 0 && <p className="py-8 text-center text-[12px] text-neutral-400">Aucune demande en attente. 👍</p>}
        </div>
      </SectionCard>

      <SectionCard title="Historique des décisions">
        <div className="space-y-2.5">
          {history.map((v) => (
            <div key={v.id} className="flex items-center justify-between rounded-xl border border-neutral-100 px-3.5 py-2.5">
              <div>
                <p className="text-[13px] font-medium text-neutral-800">{v.type} {v.reference} — {v.supplier}</p>
                <p className="text-[11px] text-neutral-400">{v.requester} · {fmt(v.amount)}</p>
              </div>
              <Pill style={{ backgroundColor: VALIDATION_STATUS_STYLE[v.status].bg, color: VALIDATION_STATUS_STYLE[v.status].text }}>{v.status}</Pill>
            </div>
          ))}
          {history.length === 0 && <p className="py-6 text-center text-[12px] text-neutral-400">Aucune décision enregistrée pour le moment.</p>}
        </div>
      </SectionCard>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* VALIDATIONS — Seuils configurables                                   */
/* ------------------------------------------------------------------ */
function ThresholdsTab({ thresholds, onUpdate }) {
  return (
    <SectionCard title="Matrice de seuils de validation" action={<Pill style={{ backgroundColor: "#FEF2F2", color: BRAND_DARK }}>Configurable</Pill>}>
      <p className="mb-4 text-[12px] text-neutral-400">Définit quel niveau hiérarchique doit approuver une dépense ou un bon de commande selon son montant. Ces seuils s'appliquent automatiquement à chaque nouvelle demande.</p>
      <div className="space-y-2.5">
        {thresholds.map((t, i) => (
          <div key={t.id} className="flex flex-col gap-2 rounded-xl border border-neutral-100 p-3.5 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-neutral-800">
              <span>{fmt(t.min)}</span>
              <ArrowRight size={13} className="text-neutral-300" />
              <span>{t.max === null ? "et plus" : fmt(t.max)}</span>
            </div>
            <div className="flex flex-1 items-center gap-2 sm:justify-end">
              <span className="text-[12px] text-neutral-400">Validateur :</span>
              <select
                value={t.role}
                onChange={(e) => onUpdate(t.id, "role", e.target.value)}
                className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[12px] font-semibold text-neutral-700 outline-none"
              >
                {ROLES_LIST.concat(["Propriétaire"]).map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[11px] text-neutral-400"><Info size={12} /> Exemple : une commande de 350 000 F déclenche automatiquement une validation « {requiredRoleFor(350000, thresholds)} ».</p>
    </SectionCard>
  );
}

function ValidationsModule({ validations, onDecide, thresholds, onUpdateThreshold }) {
  const [tab, setTab] = useState("attente");
  const tabs = [
    { id: "attente", label: "Demandes en attente", icon: ClipboardList },
    { id: "seuils", label: "Seuils configurables", icon: Landmark },
  ];
  return (
    <div>
      <div className="mb-5 flex gap-1 rounded-xl bg-neutral-100 p-1" style={{ width: "fit-content" }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors"
            style={tab === t.id ? { backgroundColor: "white", color: INK, boxShadow: "0 1px 2px rgba(0,0,0,0.08)" } : { color: "#71717A" }}>
            <t.icon size={14} style={{ color: tab === t.id ? BRAND : "#A1A1AA" }} />
            {t.label}
          </button>
        ))}
      </div>
      {tab === "attente" && <ValidationsPendingTab validations={validations} onDecide={onDecide} />}
      {tab === "seuils" && <ThresholdsTab thresholds={thresholds} onUpdate={onUpdateThreshold} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Autres vues (inchangées / placeholders)                              */
/* ------------------------------------------------------------------ */
function PlaceholderView({ pageId }) {
  const group = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === pageId);
  const Icon = group?.icon || Sparkles;
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-neutral-200 bg-white text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "#FEF2F2", color: BRAND }}>
        <Icon size={22} />
      </div>
      <p className="text-sm font-semibold text-neutral-800">Module en cours de préparation</p>
      <p className="max-w-xs text-[13px] text-neutral-400">
        Cet écran fera partie d'une prochaine itération du prototype. Les modules Chambres et Clients sont pleinement
        interactifs pour cette démonstration.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nouvelle réservation — modal fonctionnelle                           */
/* ------------------------------------------------------------------ */
function NewReservationModal({ onClose, rooms, reservations, onCreate, today }) {
  const [client, setClient] = useState("");
  const [type, setType] = useState("Standard");
  const [arrival, setArrival] = useState(toInputValue(addDays(today, 1)));
  const [departure, setDeparture] = useState(toInputValue(addDays(today, 2)));
  const [extras, setExtras] = useState([]);

  const arrivalDate = new Date(arrival + "T00:00:00");
  const departureDate = new Date(departure + "T00:00:00");
  const nights = departureDate > arrivalDate ? nightsBetween(arrivalDate, departureDate) : 0;

  const candidateRooms = rooms.filter((r) => r.type === type);
  const availableRooms = candidateRooms.filter(
    (r) => !reservations.some((res) => res.roomId === r.id && res.status !== "Annulée" && overlaps(res.arrival, res.departure, arrivalDate, departureDate))
  );
  const assignedRoom = availableRooms[0] || null;

  const extrasTotal = extras.reduce((sum, id) => {
    const e = EXTRAS.find((x) => x.id === id);
    if (!e) return sum;
    return sum + (e.id === "crib" ? e.price : e.price * nights);
  }, 0);
  const roomTotal = nights * ROOM_TYPES[type].price;
  const total = roomTotal + extrasTotal;

  const canSubmit = client.trim().length > 0 && nights > 0 && assignedRoom;

  const toggleExtra = (id) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    onCreate({
      client,
      roomId: assignedRoom.id,
      type,
      arrival: arrivalDate,
      departure: departureDate,
      montant: total,
      extras,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-neutral-900">Nouvelle réservation</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-700"><X size={18} /></button>
        </div>

        <div className="space-y-3.5">
          <div>
            <label className="text-[12px] font-medium text-neutral-500">Nom du client</label>
            <input
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400"
              placeholder="Ex. Aïcha Kouassi"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[12px] font-medium text-neutral-500">Arrivée</label>
              <input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-neutral-500">Départ</label>
              <input type="date" value={departure} onChange={(e) => setDeparture(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400" />
            </div>
          </div>

          <div>
            <label className="text-[12px] font-medium text-neutral-500">Type de chambre</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-[13px] outline-none focus:border-neutral-400">
              {Object.keys(ROOM_TYPES).map((t) => (
                <option key={t} value={t}>{t} — {fmt(ROOM_TYPES[t].price)} / nuit</option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-neutral-400">
              {availableRooms.length} chambre{availableRooms.length > 1 ? "s" : ""} {type} disponible{availableRooms.length > 1 ? "s" : ""} sur cette période
            </p>
          </div>

          <div>
            <label className="text-[12px] font-medium text-neutral-500">Suppléments</label>
            <div className="mt-1.5 space-y-1.5">
              {EXTRAS.map((e) => (
                <label key={e.id} className="flex cursor-pointer items-center justify-between rounded-lg border border-neutral-200 px-3 py-2 text-[12px]">
                  <span className="flex items-center gap-2">
                    <input type="checkbox" checked={extras.includes(e.id)} onChange={() => toggleExtra(e.id)} />
                    {e.label}
                  </span>
                  <span className="text-neutral-400">{fmt(e.price)} {e.unit}</span>
                </label>
              ))}
            </div>
          </div>

          {nights > 0 && !assignedRoom && (
            <div className="flex items-start gap-2 rounded-xl px-3 py-2.5 text-[12px]" style={{ backgroundColor: "#FEF2F2", color: BRAND_DARK }}>
              <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" />
              Aucune chambre {type} disponible du {fmtShort(arrivalDate)} au {fmtShort(departureDate)}. Choisissez une autre période ou un autre type de chambre.
            </div>
          )}

          {nights > 0 && assignedRoom && (
            <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-3 text-[12px]">
              <div className="flex justify-between text-neutral-500"><span>Chambre attribuée</span><span className="font-semibold text-neutral-800">N° {assignedRoom.id}</span></div>
              <div className="flex justify-between text-neutral-500"><span>{nights} nuit{nights > 1 ? "s" : ""} × {fmt(ROOM_TYPES[type].price)}</span><span className="font-medium text-neutral-700">{fmt(roomTotal)}</span></div>
              {extrasTotal > 0 && <div className="flex justify-between text-neutral-500"><span>Suppléments</span><span className="font-medium text-neutral-700">{fmt(extrasTotal)}</span></div>}
              <div className="mt-1.5 flex justify-between border-t border-neutral-200 pt-1.5 text-[13px] font-bold text-neutral-900"><span>Total</span><span>{fmt(total)}</span></div>
            </div>
          )}
        </div>

        <div className="mt-5 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-[13px] font-semibold text-neutral-600 hover:bg-neutral-50">Annuler</button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
            style={{ backgroundColor: BRAND }}
          >
            Créer la réservation
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                   */
/* ------------------------------------------------------------------ */
export default function App() {
  const [active, setActive] = useState("chambres");
  const today = useMemo(() => startOfToday(), []);
  const [rooms, setRooms] = useState(buildRooms);
  const [reservations, setReservations] = useState(() => buildReservations(buildRooms(), today));
  const [notes, setNotes] = useState(NOTES_SEED);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [clients] = useState(CLIENTS_SEED);
  const [sheets, setSheets] = useState(ID_SHEETS_SEED);
  const [prospects, setProspects] = useState(PROSPECTS_SEED);
  const [users, setUsers] = useState(USERS_SEED);
  const [auditLogs, setAuditLogs] = useState(AUDIT_LOG_SEED);
  const [suppliers] = useState(SUPPLIERS_SEED);
  const [purchaseOrders, setPurchaseOrders] = useState(PURCHASE_ORDERS_SEED);
  const [thresholds, setThresholds] = useState(THRESHOLDS_SEED);
  const [validations, setValidations] = useState(VALIDATIONS_SEED);

  const createPurchaseOrder = ({ supplierId, requester, items, total, role }) => {
    const id = `BC${purchaseOrders.length + 1}`;
    setPurchaseOrders((prev) => [...prev, { id, supplierId, requester, items, status: "En attente de validation", createdAt: "Aujourd'hui" }]);
    const supplierName = suppliers.find((s) => s.id === supplierId)?.name || "—";
    setValidations((prev) => [
      { id: `V${prev.length + 1}`, type: "Bon de commande", reference: id, supplier: supplierName, amount: total, requester, requiredRole: role, status: "En attente", createdAt: "Aujourd'hui" },
      ...prev,
    ]);
    addAuditLog({ user: requester, action: "Création bon de commande", entity: id, detail: `${fmt(total)} — validation requise (${role})` });
    setToast(`Bon de commande ${id} envoyé pour validation (${role})`);
    setTimeout(() => setToast(null), 3500);
  };

  const decideValidation = (id, decision) => {
    const v = validations.find((x) => x.id === id);
    if (!v) return;
    setValidations((prev) => prev.map((x) => (x.id === id ? { ...x, status: decision } : x)));
    if (v.type === "Bon de commande") {
      setPurchaseOrders((prev) => prev.map((po) => (po.id === v.reference ? { ...po, status: decision === "Approuvée" ? "Confirmée" : "Rejetée" } : po)));
    }
    addAuditLog({ user: "Direction", action: decision === "Approuvée" ? "Approbation" : "Rejet", entity: `${v.type} ${v.reference}`, detail: `${fmt(v.amount)} — ${decision}` });
    setToast(`${v.reference} ${decision === "Approuvée" ? "approuvé" : "rejeté"}`);
    setTimeout(() => setToast(null), 3500);
  };

  const updateThreshold = (id, field, value) => {
    setThresholds((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
    addAuditLog({ user: "Directeur Général", action: "Modification seuil de validation", entity: id, detail: `${field} → ${value}` });
  };

  const addAuditLog = (entry) => {
    setAuditLogs((prev) => [{ id: `A${prev.length + 1}`, when: fmtNow(), ...entry }, ...prev]);
  };

  const performCheckin = (reservationId) => {
    const r = reservations.find((x) => x.id === reservationId);
    if (!r) return;
    setReservations((prev) => prev.map((x) => (x.id === reservationId ? { ...x, status: "En cours" } : x)));
    setRooms((prev) => prev.map((room) => (room.id === r.roomId ? { ...room, status: "occupee", guest: r.client } : room)));
    addAuditLog({ user: "Aïcha Konaté", action: "Check-in", entity: `Réservation ${r.id}`, detail: "Statut : Confirmée → En cours" });
    setToast(`Check-in enregistré — chambre ${r.roomId}, ${r.client}`);
    setTimeout(() => setToast(null), 3500);
  };

  const performCheckout = (reservationId, total) => {
    const r = reservations.find((x) => x.id === reservationId);
    if (!r) return;
    setReservations((prev) => prev.map((x) => (x.id === reservationId ? { ...x, status: "Terminée" } : x)));
    setRooms((prev) => prev.map((room) => (room.id === r.roomId ? { ...room, status: "nettoyage", guest: null } : room)));
    addAuditLog({ user: "Aïcha Konaté", action: "Check-out", entity: `Réservation ${r.id}`, detail: `Facture générée — ${fmt(total)} encaissés` });
    setToast(`Check-out enregistré — facture de ${fmt(total)} générée`);
    setTimeout(() => setToast(null), 3500);
  };

  const toggleUserStatus = (id) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: u.status === "Actif" ? "Inactif" : "Actif" } : u)));
    const u = users.find((x) => x.id === id);
    if (u) addAuditLog({ user: "Sarah Ben Ali", action: u.status === "Actif" ? "Désactivation utilisateur" : "Réactivation utilisateur", entity: u.name, detail: `Statut basculé` });
  };

  const createUser = ({ name, email, role }) => {
    setUsers((prev) => [...prev, { id: `U${prev.length + 1}`, name, email, roles: [role], status: "Actif", lastLogin: "—" }]);
    addAuditLog({ user: "Sarah Ben Ali", action: "Création utilisateur", entity: name, detail: `Rôle attribué : ${role}` });
    setToast(`Compte créé pour ${name}`);
    setTimeout(() => setToast(null), 3500);
  };

  const generateSheet = ({ client, ref }) => {
    const token = Math.random().toString(36).slice(2, 8);
    setSheets((prev) => [...prev, { id: `ID${prev.length + 1}`, client, ref, status: "en_attente", token, createdAt: "aujourd'hui" }]);
  };
  const completeSheet = (id) => {
    setSheets((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: "complete", piece: { type: "CNI", numero: `CI0${Math.floor(100000 + Math.random() * 900000)}`, naissance: "—", nationalite: "Ivoirienne", adresse: "Abidjan" } }
          : s
      )
    );
  };
  const addProspect = ({ nom, prenom, telephone }) => {
    setProspects((prev) => [{ id: `P${prev.length + 1}`, nom, prenom, telephone, status: "Nouveau", date: "aujourd'hui" }, ...prev]);
  };
  const setProspectStatus = (id, status) => {
    setProspects((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const updateRoom = (id, status) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, status, guest: status === "libre" || status === "nettoyage" ? null : r.guest } : r)));
  };

  const createReservation = (data) => {
    const id = `R${reservations.length + 1}`;
    setReservations((prev) => [...prev, { id, status: data.arrival.getTime() === today.getTime() ? "En cours" : "Confirmée", ...data }]);
    if (data.arrival.getTime() === today.getTime()) {
      setRooms((prev) => prev.map((r) => (r.id === data.roomId ? { ...r, status: "occupee", guest: data.client } : r)));
    } else {
      setRooms((prev) => prev.map((r) => (r.id === data.roomId ? { ...r, status: "reservee", guest: data.client } : r)));
    }
    setToast(`Réservation créée — chambre ${data.roomId} attribuée à ${data.client}`);
    setTimeout(() => setToast(null), 3500);
  };

  const meta = PAGE_META[active];

  return (
    <div className="flex h-screen w-full bg-neutral-50 text-neutral-900" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <Sidebar
        active={active}
        onNavigate={(id) => { setActive(id); setMobileNavOpen(false); }}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar title={meta.title} subtitle={meta.subtitle} onNewReservation={() => setShowModal(true)} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          {active === "dashboard" && <DashboardView rooms={rooms} />}
          {active === "chambres" && (
            <ChambresModule
              rooms={rooms}
              reservations={reservations}
              onUpdateRoom={updateRoom}
              notes={notes}
              setNotes={setNotes}
              today={today}
              openNewReservation={() => setShowModal(true)}
              onCheckin={performCheckin}
              onCheckout={performCheckout}
            />
          )}
          {active === "clients" && (
            <ClientsModule
              clients={clients}
              sheets={sheets}
              onGenerateSheet={generateSheet}
              onCompleteSheet={completeSheet}
              prospects={prospects}
              onAddProspect={addProspect}
              onProspectStatus={setProspectStatus}
            />
          )}
          {active === "administration" && (
            <AdministrationModule
              users={users}
              onToggleUserStatus={toggleUserStatus}
              onCreateUser={createUser}
              logs={auditLogs}
            />
          )}
          {active === "fournisseurs" && (
            <FournisseursModule
              suppliers={suppliers}
              purchaseOrders={purchaseOrders}
              thresholds={thresholds}
              onCreatePO={createPurchaseOrder}
            />
          )}
          {active === "validations" && (
            <ValidationsModule
              validations={validations}
              onDecide={decideValidation}
              thresholds={thresholds}
              onUpdateThreshold={updateThreshold}
            />
          )}
          {!["dashboard", "chambres", "clients", "administration", "fournisseurs", "validations"].includes(active) && <PlaceholderView pageId={active} />}
        </main>
      </div>

      {showModal && (
        <NewReservationModal onClose={() => setShowModal(false)} rooms={rooms} reservations={reservations} onCreate={createReservation} today={today} />
      )}

      {toast && (
        <div className="fixed bottom-4 left-4 right-4 z-50 flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-[13px] font-medium text-white shadow-lg sm:left-auto sm:right-6 sm:bottom-6">
          <CheckCircle2 size={15} style={{ color: "#34D399" }} />
          {toast}
        </div>
      )}
    </div>
  );
}
