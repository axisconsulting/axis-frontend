import React from "react";
import { Link } from "react-router-dom";
import {
   Container,
   Inner,
   IconWrapper,
   TextEl,
   SubtextEl,
   ClickableWrapper,
} from "./IconContainer.styled";

export interface IconContainerProps {
   Icon: React.ElementType;
   Text: string;
   Subtext?: string;
   clickTo?: string;
   sizePercent?: number;
}

const IconContainer: React.FC<IconContainerProps> = ({
   Icon,
   Text,
   Subtext,
   clickTo = "",
   sizePercent = 70,
}) => {
   const isClickable = clickTo.trim() !== "";

   const content = (
      <Inner clickable={isClickable}>
         <IconWrapper>
            <Icon size={`${sizePercent}%`} />
         </IconWrapper>
         <div>
            <TextEl>{Text}</TextEl>
            {Subtext && <SubtextEl>{Subtext}</SubtextEl>}
         </div>
      </Inner>
   );

   // Pages on our own site open in the same tab
   if (clickTo.startsWith("/")) {
      return (
         <ClickableWrapper as={Link} to={clickTo}>
            {content}
         </ClickableWrapper>
      );
   }

   return isClickable ? (
      <ClickableWrapper href={clickTo} target="_blank" rel="noopener noreferrer">
         {content}
      </ClickableWrapper>
   ) : (
      <Container>{content}</Container>
   );
};

export default IconContainer;
