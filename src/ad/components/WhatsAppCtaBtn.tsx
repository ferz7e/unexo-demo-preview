import { Icon, Link, Button } from "@chakra-ui/react";
import { RiWhatsappFill } from "react-icons/ri";

type WhatsAppCtaBtnProps = {
  tel: string | null;
};

export function WhatsAppCtaBtn({ tel }: WhatsAppCtaBtnProps) {
  if (!tel) {
    return (
      <Button variant="subtle" size="sm" disabled>
        <Icon>
          <RiWhatsappFill />
        </Icon>
      </Button>
    );
  }

  const href = `https://wa.me/${tel}`;

  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" fontWeight="bold" _hover={{ textDecoration: "none" }}>
      <Button variant="subtle" size="sm">
        <Icon>
          <RiWhatsappFill />
        </Icon>
      </Button>
    </Link>
  );
}
