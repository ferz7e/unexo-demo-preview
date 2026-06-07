import { Link, Text } from "@chakra-ui/react";

export const DemoNoticeFooter = () => {
  return (
    <Text
      as="div"
      position="fixed"
      left="0"
      right="0"
      bottom="0"
      zIndex="banner"
      px="4"
      py="2"
      bg="yellow.300"
      color="black"
      fontSize={{ base: "2xs", md: "xs" }}
      fontWeight="semibold"
      textAlign="center"
      boxShadow="0 -1px 8px rgba(0, 0, 0, 0.12)">
      Esta es una version demo de Unexo. Los datos, usuarios, aportes e interacciones son simulados. Hecho por{" "}
      <Link href="https://www.linkedin.com/in/ferz7e/" target="_blank" rel="noopener noreferrer" color="black" textDecoration="underline">
        ferz7e
      </Link>
      .
    </Text>
  );
};
