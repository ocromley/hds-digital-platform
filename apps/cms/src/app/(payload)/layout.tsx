import React from "react";
import config from "@payload-config";
import { RootLayout, handleServerFunctions } from "@payloadcms/next/layouts";
import { importMap } from "./admin/importMap";

import "@payloadcms/next/css";

async function serverFunction(args: import("payload").ServerFunctionClientArgs) {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
}

export { metadata } from "@payloadcms/next/layouts";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  );
}
