import { PLUGGABLE_IO_FRAMEWORK_PROVIDER_FACTORY_EXTENSION_POINT } from "@flowscripter/pluggable-io-framework-api";
import type {
  ExtensionDescriptor,
  Plugin,
} from "@flowscripter/dynamic-plugin-framework/plugin";
import {
  httpIOProviderFactory,
  httpsIOProviderFactory,
} from "./HttpIOProviderFactory.ts";
import packageJson from "../package.json" with { type: "json" };

const API_PACKAGE = "@flowscripter/pluggable-io-framework-api";

const extensionDescriptors: ExtensionDescriptor[] = [
  httpIOProviderFactory,
  httpsIOProviderFactory,
].map((factory) => ({
  extensionPoint: PLUGGABLE_IO_FRAMEWORK_PROVIDER_FACTORY_EXTENSION_POINT,
  factory: { create: () => Promise.resolve(factory) },
}));

/**
 * Registers one provider factory for `http` and one for `https`. The API package is
 * supplied by the host, so the plugin declares the version range it supports, read from
 * its `package.json` peer dependency.
 */
const httpPlugin: Plugin = {
  extensionDescriptors,
  sharedModules: { [API_PACKAGE]: packageJson.peerDependencies[API_PACKAGE] },
};

export default httpPlugin;
