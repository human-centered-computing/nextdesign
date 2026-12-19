export interface DesignCopy { readonly role:string; readonly purpose:string; readonly functions:readonly string[]; readonly boundary:string; readonly handoff:string; readonly acceptance:string; }
export interface DesignView { readonly name:string; readonly kind:'catalog'|'additional'; readonly family:string; readonly layout:'queue'|'compare'|'record'|'table'|'steps'|'timeline'; readonly example:DesignExample; readonly exampleTr:DesignExample; readonly en:DesignCopy; readonly tr:DesignCopy; }

export interface DesignExample { readonly title:string; readonly action:string; readonly sample:readonly {readonly label:string;readonly value:string}[]; }
