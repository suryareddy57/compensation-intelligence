export interface UIComponentConfig {
  id: string;
  type: string; // e.g., 'Button', 'Input', 'Container'
  props?: Record<string, any>; // Flexible props that the JSON might pass
  children?: UIComponentConfig[]; // Nested components
}

export interface AppConfig {
  appName: string;
  layout: UIComponentConfig;
}