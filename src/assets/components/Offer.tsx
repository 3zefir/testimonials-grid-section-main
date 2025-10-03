import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import imageDaniel from "../images/image-daniel.jpg";
//@ts-ignore
import ScrollReveal from 'scrollreveal'
import {uiComponents} from "../data/uiComponents.ts";

const {AvatarTitle, AvatarParagraph, CardTitle, CardInfo} = uiComponents

const Offer: FC = () => {
    const offerRef = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '450px'
        })

        sr.reveal(offerRef.current, {
            origin: 'left',
            duration: 1500,
            delay: 1000
        })
    }, []);

    return (
        <Box className="main__offer" ref={offerRef}>

            <Box className="offer__header">

                <Box className="header__user">

                    <img src={imageDaniel} alt="" className="user__image"/>
                    <AvatarTitle className="user__title">Daniel Clifford</AvatarTitle>
                    <AvatarParagraph className="user__info">Verified Graduate</AvatarParagraph>

                </Box>

                <Box className="content__user">

                    <CardTitle className="user__title">I received a job offer mid-course, and the subjects I learned were current, if not more so,
                        in the company I joined. I honestly feel I got every penny’s worth.</CardTitle>

                </Box>

                <Box className="footer__user">

                    <CardInfo className="user__info"> “ I was an EMT for many years before I joined the bootcamp. I’ve been looking to make a
                        transition and have heard some people who had an amazing experience here. I signed up
                        for the free intro course and found it incredibly fun! I enrolled shortly thereafter.
                        The next 12 weeks was the best - and most grueling - time of my life. Since completing
                        the course, I’ve successfully switched careers, working as a Software Engineer at a VR startup. ”</CardInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Offer;