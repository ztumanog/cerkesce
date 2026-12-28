/**
 * File: src/components/Footer.tsx
 * Layer: UI
 */

import React from "react";
import { Box, Button, Container, Flex, Link, Separator, Text } from "@radix-ui/themes";

export interface FooterLink {
  ad: string;
  href?: string;
  onClick?: (() => void) | boolean;
  icon?: React.ComponentType<{ className?: string }>;
}

export const Footer: React.FC<{ links?: FooterLink[] }> = ({ links = [] }) => {
  return (
    <Box
      asChild
      style={{
        borderTop: "1px solid var(--gray-a5)",
        background: "var(--gray-2)",
      }}
    >
      <footer>
        <Container size="4" px="4" py="6">
          <Flex direction="column" gap="5">
            {links.length > 0 && (
              <>
                <Flex wrap="wrap" gap="2" justify="center" align="center">
                  {links.map((link, idx) => {
                    const IconComponent = link.icon;
                    const isClickable = Boolean(link.onClick);

                    const icerik = (
                      <Flex align="center" gap="2">
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                        <Text size="2">{link.ad}</Text>
                      </Flex>
                    );

                    return isClickable ? (
                      <Button
                        key={idx}
                        variant="ghost"
                        color="gray"
                        size="2"
                        onClick={typeof link.onClick === "function" ? link.onClick : undefined}
                      >
                        {icerik}
                      </Button>
                    ) : (
                      <Button key={idx} variant="ghost" color="gray" size="2" asChild>
                        <Link href={link.href ?? "#"} underline="none" color="gray">
                          {icerik}
                        </Link>
                      </Button>
                    );
                  })}
                </Flex>
                <Separator size="4" />
              </>
            )}

            <Flex direction="column" align="center" gap="2">
              <Text size="3" weight="bold" align="center">
                © 2026 Çerkesçe Sözlük ve Dil Korpusu
              </Text>

              <Flex
                direction={{ initial: "column", sm: "row" }}
                align="center"
                gap={{ initial: "1", sm: "3" }}
              >
                <Text size="2" color="gray" align="center">
                  Proje Sahibi ve Tasarım:{" "}
                  <Text as="span" weight="bold" color="gray" highContrast>
                    Zeki Tuman
                  </Text>
                </Text>

                <Box display={{ initial: "none", sm: "block" }}>
                  <Separator orientation="vertical" size="1" />
                </Box>

                <Text size="2" color="gray" align="center">
                  Geliştirme ve Katkı:{" "}
                  <Text as="span" weight="bold" color="gray" highContrast>
                    Yusuf Tuman
                  </Text>
                </Text>
              </Flex>
            </Flex>
          </Flex>
        </Container>
      </footer>
    </Box>
  );
};

export default Footer;