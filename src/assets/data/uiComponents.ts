import {styled, Typography} from "@mui/material";

export const uiComponents = {
    CardTitle: styled(Typography)({
        fontFamily: 'Barlow Semi Condensed',
        color: 'white',
        width: '94%',
        lineHeight: '23px',
        fontSize: '1.2rem',
        fontWeight: '500',
        letterSpacing: '.4px'
    }),
    CardInfo: styled(Typography)({
        fontFamily: 'Barlow Semi Condensed',
        fontSize: '.8rem',
        color: 'white',
        fontWeight: '400',
        width: '94%',
        letterSpacing: '.15px',
        lineHeight: '18.2px'
    }),
    AvatarTitle: styled(Typography)({
        fontFamily: 'Barlow Semi Condensed',
        fontSize: '.8rem',
        color: 'white',

    }),
    AvatarParagraph: styled(Typography)({
        fontFamily: 'Barlow Semi Condensed',
        fontSize: '.7rem',
        color: 'white',
        fontWeight: '100'
    })
}