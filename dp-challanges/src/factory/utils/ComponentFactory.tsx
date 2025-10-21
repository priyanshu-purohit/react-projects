import Button from "../Button"
import Card from "../Card"
import Modal from "../Modal"
import type { ButtonProps, CardProps, ModalProps } from "./componentTypes"

export type ComponentConfig = 
  { type: "button", props: ButtonProps } 
| { type: "modal", props: ModalProps }
| { type: "card", props: CardProps };

const ComponentFactory = ( config : ComponentConfig) => {
  switch(config.type) {
    case "button":
      return <Button {...config.props}/>
    case "modal":
      return <Modal {...config.props}/>
    case "card":
      return <Card {...config.props}/>
    default:
      throw new Error("unknown component type");
  }
}

export default ComponentFactory