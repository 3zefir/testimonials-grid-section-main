import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import imagePatrick from "../images/image-patrick.jpg";
//@ts-ignore
import ScrollReveal from 'scrollreveal'
import {uiComponents} from "../data/uiComponents.ts";

const {AvatarTitle, AvatarParagraph, CardTitle, CardInfo} = uiComponents

const Support: FC = () => {
    const supportRef = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '450px'
        })

        sr.reveal(supportRef.current, {
            origin: 'left',
            duration: 1500,
            delay: 500
        })
    }, []);

    return (
        <Box className="main__support" ref={supportRef}>

            <Box className="support__header">

                <Box className="header__user">

                    <img src={imagePatrick} alt="" className="user__image"/>
                    <AvatarTitle className="user__title">Patrick Abrams</AvatarTitle>
                    <AvatarParagraph className="user__info">Verified Graduate</AvatarParagraph>

                </Box>

                <Box className="content__user">

                    <CardTitle className="user__title" sx={{
                        width: '93%'
                    }}>Awesome teaching support from TAs who did the bootcamp themselves. Getting guidance from them and
                        learning from their experiences was easy.</CardTitle>

                </Box>

                <Box className="footer__user">

                    <CardInfo className="user__info" sx={{
                        width: '93%'
                    }}>“ The staff seem genuinely concerned about my progress which I find really refreshing. The program
                        gave me the confidence necessary to be able to go out in the world and present myself as a capable
                        junior developer. The standard is above the rest. You will get the personal attention you need from
                        an incredible community of smart and amazing people. ”</CardInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Support;