import { useState } from 'react';
import {
    Box,
    TextField,
    Button,
} from '@mui/material';
import axios from 'axios';

const endpointMapping = {
    'Notion': 'notion',
    'Airtable': 'airtable',
    'HubSpot': 'hubspot',
};

export const DataForm = ({ integrationType, credentials }) => {
    const [loadedData, setLoadedData] = useState(null);
    const endpoint = endpointMapping[integrationType];

    const handleLoad = async () => {
        try {
            const formData = new FormData();
            formData.append('credentials', JSON.stringify(credentials));
            let response

            if (endpoint === 'hubspot') {
                response = await axios.post(`http://localhost:8000/integrations/${endpoint}/get_hubspot_items`, formData);
            }
            else {
                response = await axios.post(`http://localhost:8000/integrations/${endpoint}/load`, formData);
            }
            const data = response.data;

            console.log(`Data being loaded for ${integrationType}: `, data);
            setLoadedData(data);
        } catch (e) {
            alert(e?.response?.data?.detail);
        }
    }

    return (
        <Box display='flex' justifyContent='center' alignItems='center' flexDirection='column' width='100%'>
            <Box display='flex' flexDirection='column' width='100%'>
                <TextField
                    label="Loaded Data"
                    value={
                        loadedData
                            ? JSON.stringify(loadedData, null, 2)
                            : ''
                    }
                    sx={{ mt: 2 }}
                    InputLabelProps={{ shrink: true }}
                    disabled
                    multiline
                    rows={10}
                    fullWidth
                    InputProps={{
                        style: {
                            fontFamily: 'monospace',
                            fontSize: '0.85rem',
                            whiteSpace: 'pre',
                        },
                    }}
                />
                <Button
                    onClick={handleLoad}
                    sx={{mt: 2}}
                    variant='contained'
                >
                    Load Data
                </Button>
                <Button
                    onClick={() => setLoadedData(null)}
                    sx={{mt: 1}}
                    variant='contained'
                >
                    Clear Data
                </Button>
            </Box>
        </Box>
    );
}
