import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://ehypniisbgeovdiopwjy.supabase.co/rest/v1/',
    headers: {
        apikey: "sb_publishable_qZEbApuJHM9z4oBKjJKgbQ_AP7ds-9A",
        //authorization: "Bearer sb_publishable_NpPDHfLA9mkqSYo_vu5tXg_4bRx680n"
    }
})

