import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DonationTable = () => {
    const [donations, setDonations] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        // Fetch donation data from the backend
        const fetchDonations = async () => {
            try {
                const response = await axios.get('http://localhost:8080/alldonations');
                setDonations(response.data); // Store data in state
                setError(''); // Clear errors if any
            } catch (err) {
                console.error('Error fetching donations:', err);
                setError('Failed to load donations. Please try again later.');
            }
        };

        fetchDonations();
    }, []);

    // Inline styles
    const tableStyle = {
        borderCollapse: 'collapse',
        width: '50%', // Adjusted to half of the page width
        margin: '0 auto', // Centers the table
    };

    const thTdStyle = {
        border: '1px solid #ddd',
        padding: '8px',
    };

    const thStyle = {
        backgroundColor: '#f4f4f4',
        textAlign: 'left',
    };

    const trHoverStyle = {
        backgroundColor: '#f1f1f1',
    };

    return (
        <div>
            <h2>Recent Donations</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!error && donations.length > 0 ? (
                <table style={tableStyle}>
                    <thead>
                        <tr>
                            <th style={thStyle}>ID</th>
                            <th style={thStyle}>Name</th>
                            <th style={thStyle}>Amount</th>
                            <th style={thStyle}>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {donations.map((donation) => (
                            <tr key={donation.id} style={trHoverStyle}>
                                <td style={thTdStyle}>{donation.id}</td>
                                <td style={thTdStyle}>{donation.name}</td>
                                <td style={thTdStyle}>{donation.amount}</td>
                                <td style={thTdStyle}>{donation.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !error && <p>No donations available.</p>
            )}
        </div>
    );
};

export default DonationTable;
