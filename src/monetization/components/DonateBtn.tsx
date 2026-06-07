import React from "react";
import { Text, Portal, CloseButton, Dialog, IconButton } from "@chakra-ui/react";
import { BiSolidCoffee } from "react-icons/bi";

// Componente principal DonateBtn
export default function DonateBtn(): React.ReactElement {
  // Constantes para accesibilidad y textos del modal
  const ARIA_LABEL = "Botón para realizar una donación";
  const MODAL_TITLE = "Donar al autor de la contribución";

  return (
    // Root del Dialog de Chakra UI
    <Dialog.Root placement="center">
      {/* Trigger que abre el modal */}
      <Dialog.Trigger asChild>
        <IconButton aria-label={ARIA_LABEL} size="xs" borderRadius="full" p="2" variant="subtle" color="blue.600">
          Doná al autor <BiSolidCoffee /> {/* Ícono de café dentro del botón */}
        </IconButton>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop /> {/* Fondo semitransparente detrás del modal */}
        <Dialog.Positioner>
          {/* Posiciona el modal en el centro */}
          <Dialog.Content p="4">
            {/* Contenedor principal del modal */}
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">{MODAL_TITLE}</Dialog.Title> {/* Título del modal */}
            </Dialog.Header>
            <Dialog.Body>
              <Text color="gray.600" fontSize="sm" fontWeight="medium">
                Los datos de donación no están disponibles en esta demo.
              </Text>
            </Dialog.Body>
            {/* Botón para cerrar el modal */}
            <Dialog.CloseTrigger asChild>
              <CloseButton position="absolute" top="2" right="2" size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
