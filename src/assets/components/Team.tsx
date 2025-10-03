import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import imageJonathan from "../images/image-jonathan.jpg";
//@ts-ignore
import ScrollReveal from 'scrollreveal'
import {uiComponents} from "../data/uiComponents.ts";

const {AvatarTitle, AvatarParagraph, CardTitle, CardInfo} = uiComponents

const Team: FC = () => {
    const teamRef = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '450px'
        })

        sr.reveal(teamRef.current, {
            origin: 'left',
            duration: 1500,
            delay: 250
        })
    }, []);

    return (
        <Box className="main__team" ref={teamRef}>

            <Box className="team__header">

                <Box className="header__user">

                    <img src={imageJonathan} alt="" className="user__image"/>
                    <AvatarTitle className="user__title">Jonathan Walters</AvatarTitle>
                    <AvatarParagraph className="user__info">Verified Graduate</AvatarParagraph>

                </Box>

                <Box className="content__user">

                    <CardTitle className="user__title" sx={{
                        width: '93%'
                    }}>The team was very supportive and kept me motivated</CardTitle>

                </Box>

                <Box className="footer__user">

                    <CardInfo className="user__info" sx={{
                        width: '92%'
                    }}>“ I started as a total newbie with virtually no coding skills. I now work as a mobile engineer
                        for a big company. This was one of the best investments I’ve made in myself. ”</CardInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Team;