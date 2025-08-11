import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

function MailboxForm({addBox}) {
    const [owner, setOwner] = useState('');
    const [boxSize, setBoxSize] = useState('Small');

    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        addBox({owner, boxSize});
        navigate('/mailboxes');
    }

    return (
        <>
            <main>
                <h1>New Mailbox</h1>

                <form onSubmit={handleSubmit}>
                    <label>Enter a Boxholder:</label>
                    <input type="text" placeholder="Boxholder name" value={owner} onChange={(event) => setOwner(event.target.value)} required />

                    <label>Select a Box Size:</label>
                    <select value={boxSize} onChange={(event) => setBoxSize(event.target.value)}>
                        <option>Small</option>
                        <option>Medium</option>
                        <option>Large</option>
                    </select>

                    <button type='submit'>Submit</button>
                </form>
            </main>
        </>
    )
}

export default MailboxForm;