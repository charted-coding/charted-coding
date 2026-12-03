import {useId, useRef, useState, type ReactNode} from 'react';

import styles from './newsletter-form.module.css';

/**
 * Same Mailchimp audience as the Marmicode Cookbook,
 * subscribers are told apart by the "Charted Coding" tag.
 */
const newsletterConfig = {
  formAction:
    'https://marmicode.us3.list-manage.com/subscribe/post?u=915d6ba70c9c00912ba326214&id=71255f30c7&f_id=00dbc1e5f0',
  honeypotName: 'b_915d6ba70c9c00912ba326214_71255f30c7',
  tag: '639105',
};

export function NewsletterForm({className}: {className?: string}): ReactNode {
  const {formAction, honeypotName, tag} = newsletterConfig;
  const titleId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [isValid, setIsValid] = useState(false);

  const handleChange = () =>
    setIsValid(formRef.current?.checkValidity() ?? false);

  return (
    <section
      className={[styles.container, className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        Follow the voyage
      </h2>
      <p className={styles.lead}>
        Get notified when new resources land.
      </p>
      <form
        action={formAction}
        aria-label="Newsletter registration form"
        method="post"
        ref={formRef}
        rel="noopener"
        target="_blank">
        <div aria-hidden="true" style={{position: 'absolute', left: '-5000px'}}>
          <input
            name={honeypotName}
            readOnly
            tabIndex={-1}
            type="text"
            value=""
          />
          <input name="tags" readOnly tabIndex={-1} type="hidden" value={tag} />
        </div>
        <div className={styles.inputGroup}>
          <input
            aria-label="Email address"
            autoComplete="email"
            className={styles.input}
            name="EMAIL"
            onChange={handleChange}
            placeholder="captain@crew.dev"
            required
            type="email"
          />
          <button className={styles.button} disabled={!isValid} type="submit">
            Notify me
          </button>
        </div>
      </form>
    </section>
  );
}
