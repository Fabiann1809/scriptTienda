import { BaseManager } from "./BaseManager";
import { Approval } from "../models/Approval";

class SupervisorManager extends BaseManager<Approval> {
  get approvalList() {
    return this.list();
  }
}

export const supervisorManager = new SupervisorManager();
