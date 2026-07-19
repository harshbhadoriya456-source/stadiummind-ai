import { AIAgent } from '../types';

export interface LogMessage {
  time: string;
  sender: string;
  text: string;
  type: 'info' | 'system' | 'agent' | 'warning' | 'success';
}

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface VolunteerTask {
  id: string;
  title: string;
  location: string;
  urgency: 'routine' | 'medium' | 'high';
  status: 'pending' | 'completed';
}

export const DEFAULT_LOGS: LogMessage[] = [
  { time: '14:00:01', sender: 'System', text: 'StadiumMind Sentinel initialized. Version 2026.1.4', type: 'system' },
  { time: '14:00:05', sender: 'CrowdAgent', text: 'Analyzing thermal video arrays for Sectors A, B, C, D.', type: 'agent' },
  { time: '14:00:12', sender: 'TransportAgent', text: 'Metro Transit feeds synchronized. Bus schedules on time.', type: 'info' },
  { time: '14:00:18', sender: 'Accessibility', text: 'Wheelchair access routes clear in South Concourse.', type: 'info' },
  { time: '14:00:30', sender: 'System', text: 'All 4,200 sensors reporting green. Crowd comfort: 97%', type: 'success' },
];

export const INCIDENT_LOGS_TEMPLATE: LogMessage[] = [
  { time: '14:01:05', sender: 'System', text: '⚠️ HAZARD ALERT: Rapid crowd surge detected at East Gate B turnstiles.', type: 'warning' },
  { time: '14:01:22', sender: 'CrowdAgent', text: 'Queue length exceeds standard safety threshold. Backlog of 420+ spectators.', type: 'agent' },
  { time: '14:01:40', sender: 'TransportAgent', text: 'ACTION RECOMMENDED: Reroute inbound buses to secondary Gate C dropoff.', type: 'agent' },
  { time: '14:01:55', sender: 'SecurityAgent', text: 'DECISION: Deploying 20 auxiliary safety stewards from Sector C concourse.', type: 'agent' },
  { time: '14:02:10', sender: 'Supervisor', text: 'AUTONOMOUS ACTION PROTOCOL APPROVED: Reroutes activated, gates balanced.', type: 'success' },
  { time: '14:03:00', sender: 'System', text: 'Congestion mitigated. Queue density reduced from 98% to 12%. Flow stabilized.', type: 'success' }
];

export const DEFAULT_AGENTS: AIAgent[] = [
  { id: '1', name: 'Operations Lead AI', role: 'Supervisor', status: 'idle', task: 'Monitoring global stadium metrics.', confidence: 99 },
  { id: '2', name: 'CrowdFlow Sentinel', role: 'Crowd', status: 'idle', task: 'Scanning camera arrays for thermal density.', confidence: 97 },
  { id: '3', name: 'Safety Coordinator', role: 'Security', status: 'idle', task: 'Liaising with stewards across 12 sectors.', confidence: 98 },
  { id: '4', name: 'Transit Planner', role: 'Transport', status: 'idle', task: 'Tracking shuttle buses and train frequencies.', confidence: 96 },
  { id: '5', name: 'Assist Coordinator', role: 'Accessibility', status: 'idle', task: 'Ensuring step-free routes remain unimpeded.', confidence: 99 }
];

export const MITIGATING_AGENTS: AIAgent[] = [
  { id: '1', name: 'Operations Lead AI', role: 'Supervisor', status: 'deploying', task: 'Authorizing autonomous gate-balancing protocol.', confidence: 98 },
  { id: '2', name: 'CrowdFlow Sentinel', role: 'Crowd', status: 'processing', task: 'Analyzing gate turnstile influx bottlenecks.', confidence: 95 },
  { id: '3', name: 'Safety Coordinator', role: 'Security', status: 'warning', task: 'Relocating 20 auxiliary stewards to Gate B.', confidence: 97 },
  { id: '4', name: 'Transit Planner', role: 'Transport', status: 'processing', task: 'Diverting inbound transit buses to Gate C.', confidence: 94 },
  { id: '5', name: 'Assist Coordinator', role: 'Accessibility', status: 'idle', task: 'Ensuring step-free routes remain unimpeded.', confidence: 99 }
];

export const FOOD_ITEMS: FoodItem[] = [
  { id: '1', name: 'World Cup Combo', price: 14.99, category: 'Food', image: '🍔' },
  { id: '2', name: 'Artisanal Hot Dog', price: 8.50, category: 'Food', image: '🌭' },
  { id: '3', name: 'Grande Nachos Bowl', price: 9.99, category: 'Snack', image: '🌮' },
  { id: '4', name: 'Cold Local Craft Beer', price: 7.00, category: 'Drink', image: '🍺' },
  { id: '5', name: 'Premium Hydro Cup', price: 4.50, category: 'Drink', image: '🥤' }
];

export const TRANSLATION_DATA = {
  spanish: {
    toilet: { trans: "¿Dónde están los servicios públicos?", phon: "Don-deh es-tan los ser-vee-syos poob-lee-cos" },
    lostTicket: { trans: "Perdí mi boleto digital.", phon: "Per-dee mee boh-leh-toh dee-hee-tal" },
    taxi: { trans: "¿Dónde está la parada de taxis?", phon: "Don-deh es-tah lah pah-rah-dah deh tak-sees" },
    umbrella: { trans: "No se permiten paraguas en el estadio.", phon: "No seh per-mee-ten pah-rah-gwas en el es-tah-dyo" }
  },
  japanese: {
    toilet: { trans: "化粧室はどこですか？ (Keshōshitsu wa doko desu ka?)", phon: "Keh-shoh-sheet-soo wa doh-koh des ka?" },
    lostTicket: { trans: "デジタルチケットを紛失しました。 (Dejitaru chiketto o funshitsu shimashita.)", phon: "Deh-jee-tah-roo chee-ket-toh oh foon-sheet-soo shee-mash-tah" },
    taxi: { trans: "タクシー乗り場はどこですか？ (Takushī noriba wa doko desu ka?)", phon: "Tah-kshee noh-ree-bah wa doh-koh des ka?" },
    umbrella: { trans: "スタジアム内への傘の持ち込みは禁止されています。 (Sutajiamu-nai e no kasa no mochikomi wa kinshi sarete imasu.)", phon: "Soo-tah-jee-ah-moo nigh eh noh kah-sah noh moh-chee-koh-mee wah keen-shee sah-reh-teh ee-mas" }
  },
  french: {
    toilet: { trans: "Où sont les toilettes?", phon: "Oo son lay twal-et" },
    lostTicket: { trans: "J'ai perdu mon billet numérique.", phon: "Zhay pair-doo mohn bee-yay noo-may-reek" },
    taxi: { trans: "Où est la station de taxi?", phon: "Oo eh lah stah-syohn duh tak-see" },
    umbrella: { trans: "Les parapluies sont interdits dans le stade.", phon: "Lay pah-rah-plee son t'en-tair-dee dahn luh stad" }
  },
  german: {
    toilet: { trans: "Wo sind die Toiletten?", phon: "Voh zind dee toy-let-en" },
    lostTicket: { trans: "Ich habe mein digitales Ticket verloren.", phon: "Ikh hah-buh mine dee-gee-tah-les tik-et fair-lohr-en" },
    taxi: { trans: "Wo ist der Taxistand?", phon: "Voh ist dair tak-see-shtand" },
    umbrella: { trans: "Regenschirme sind im Stadion nicht gestattet.", phon: "Ray-gen-shir-muh zind im shtah-dee-ohn nikht guh-shtat-et" }
  }
};

export const INITIAL_VOLUNTEER_TASKS: VolunteerTask[] = [
  { id: '1', title: 'Assist accessibility seating arrival', location: 'Sector C Row 12 Seat 4', urgency: 'routine', status: 'pending' },
  { id: '2', title: 'Relocate to Gate B queue balancing', location: 'Gate B East Plaza', urgency: 'high', status: 'pending' },
  { id: '3', title: 'Inspect turnstile card scanner #4 feedback', location: 'Sector A North Entry', urgency: 'medium', status: 'pending' },
  { id: '4', title: 'Distribute medical icepacks to station B', location: 'Sector B Concourse', urgency: 'routine', status: 'completed' },
];
