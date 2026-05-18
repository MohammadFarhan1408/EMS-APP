import { lightTheme } from "@/constants/theme";
import "styled-components";

declare module "styled-components/native" {
  export interface DefaultTheme extends Partial<typeof lightTheme> {}
}
