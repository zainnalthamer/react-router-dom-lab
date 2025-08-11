import {Link} from 'react-router-dom';

function MailboxList({mailboxes = []}) {
    return (
        <>
            <main>
                <h1>Mailbox List</h1>

                <section>
                    {mailboxes.map((mailbox) => (
                        <Link to={`/mailboxes/${mailbox.id}`}>Mailbox {mailbox.id}</Link>
                    ))}
                </section>
            </main>
        </>
    )
}

export default MailboxList;