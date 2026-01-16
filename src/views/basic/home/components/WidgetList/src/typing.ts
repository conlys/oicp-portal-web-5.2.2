export interface WidgetProps {
  x: number;
  y: number;
  w: number;
  h: number;
  i: number;
  isShow?: number;
  type?: number;
  name: string;
  title?: string;
  key?: string;
  path?: string;
  static?: Boolean;
  props?: Record<string, any>;
}
