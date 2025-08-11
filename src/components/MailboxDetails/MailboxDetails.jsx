import {useParams} from 'react-router-dom';

function MailboxDetails({mailboxes}) {
    const {mailboxId} = useParams();

    const selectedMailbox = mailboxes.find((mailbox) => mailbox.id === Number(mailboxId));

    return (
        <>
            <h1>Mailbox {selectedMailbox.id}</h1>
            <h3>Details</h3>
            <p>Boxholder: {selectedMailbox.owner}</p>
            <p>Box Size: {selectedMailbox.boxSize}</p>
        </>
    )
}

export default MailboxDetails;