import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Astryx base styles come from the site's own pinned @astryxdesign/core.
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { Theme } from "@astryxdesign/core/theme";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
// The built theme object only names the theme and carries icons. Its CSS is
// NOT imported here: index.html loads the live kai.css instead.
// In a real site: import {kaiTheme} from '@kaiwashere/theme/built';
import { kaiTheme } from "../../../dist/kai.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme theme={kaiTheme} mode="system">
      <VStack gap={4} padding={8}>
        <Heading level={1}>A site on the live Kai theme</Heading>
        <Text color="secondary">
          Colors, fonts, corners and motion load from ui.kaileow.com at runtime.
        </Text>
        <Card>
          <HStack gap={2}>
            <Button label="Primary" variant="primary" />
            <Button label="Secondary" />
          </HStack>
        </Card>
      </VStack>
    </Theme>
  </StrictMode>,
);
