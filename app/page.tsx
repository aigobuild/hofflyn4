import { DemoRuntimeProvider } from "@/components/runtime/demo-runtime-provider";
import { MotionShell } from "@/components/motion-shell";
import { Base } from "@/components/examples/base";

export default function Page() {
  return <MotionShell layout="base" preview={false}><DemoRuntimeProvider><Base /></DemoRuntimeProvider></MotionShell>;
}
