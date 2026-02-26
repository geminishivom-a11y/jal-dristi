import axios from 'axios'

export async function getDashboardData(){
  const res = await axios.get(`/api/dashboard`)
  return res.data
}

export async function getChipThermal(){
  const res = await axios.get(`/api/chip-thermal`)
  return res.data
}

export async function getHeatRecovery(){
  const res = await axios.get(`/api/heat-recovery`)
  return res.data
}

export async function analyzeWithGemini(chip_temp: number, server_load: number){
  const res = await axios.post(`/api/gemini-analysis`, {
    chip_temp,
    server_load
  })
  return res.data
}

export interface TaskTransferRequest {
  source_dc_id?: string;
  task_size: number;
}

export interface TaskTransferResponse {
  source_dc_id?: string;
  recommended_destination: any;
  recommendations: Array<any>;
  explanation: string;
  task_transferred: boolean;
}

export async function initiateTaskTransfer(request: TaskTransferRequest) {
  const res = await axios.post(`/api/task-transfer`, request);
  return res.data as TaskTransferResponse;
}

export async function getDashboardDataExtended() {
  const res = await axios.get(`/api/dashboard`);
  return res.data;
}
