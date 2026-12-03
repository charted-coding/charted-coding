import {useId, useRef, useState, type FormEvent, type ReactNode} from 'react';

import styles from './newsletter-form.module.css';

/**
 * Same Mailchimp audience as the Marmicode Cookbook,
 * subscribers are told apart by the "Charted Coding" tag.
 */
const newsletterConfig = {
  /* `post-json` answers with JSONP instead of redirecting to an HTML page. */
  endpoint:
    'https://marmicode.us3.list-manage.com/subscribe/post-json?u=915d6ba70c9c00912ba326214&id=71255f30c7&f_id=00dbc1e5f0',
  honeypotName: 'b_915d6ba70c9c00912ba326214_71255f30c7',
  tag: '639105',
};

type Status =
  | {type: 'idle'}
  | {type: 'pending'}
  | {type: 'success'; message: string}
  | {type: 'error'; message: string};

export function NewsletterForm({className}: {className?: string}): ReactNode {
  const titleId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [isValid, setIsValid] = useState(false);
  const [status, setStatus] = useState<Status>({type: 'idle'});

  const handleChange = () => {
    setIsValid(formRef.current?.checkValidity() ?? false);
    if (status.type === 'error') {
      setStatus({type: 'idle'});
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({type: 'pending'});
    try {
      const response = await subscribe(new FormData(form));
      if (response.result === 'success') {
        form.reset();
        setIsValid(false);
        setStatus({type: 'success', message: toSuccessMessage(response.msg)});
      } else {
        setStatus({type: 'error', message: toErrorMessage(response.msg)});
      }
    } catch {
      setStatus({type: 'error', message: genericErrorMessage});
    }
  };

  const isPending = status.type === 'pending';

  return (
    <section
      className={[styles.container, className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        Follow the voyage
      </h2>
      <p className={styles.lead}>Get notified when new resources land.</p>
      {status.type === 'success' ? (
        <p className={styles.success} role="status">
          {status.message}
        </p>
      ) : (
        <form
          aria-label="Newsletter registration form"
          onSubmit={handleSubmit}
          ref={formRef}>
          <div
            aria-hidden="true"
            style={{position: 'absolute', left: '-5000px'}}>
            <input
              name={newsletterConfig.honeypotName}
              defaultValue=""
              tabIndex={-1}
              type="text"
            />
            <input name="tags" type="hidden" value={newsletterConfig.tag} />
          </div>
          <div className={styles.inputGroup}>
            <input
              aria-describedby={
                status.type === 'error' ? `${titleId}-error` : undefined
              }
              aria-invalid={status.type === 'error' || undefined}
              aria-label="Email address"
              autoComplete="email"
              className={styles.input}
              disabled={isPending}
              name="EMAIL"
              onChange={handleChange}
              placeholder="captain@crew.dev"
              required
              type="email"
            />
            <button
              className={styles.button}
              disabled={!isValid || isPending}
              type="submit">
              {isPending ? 'Sending…' : 'Notify me'}
            </button>
          </div>
          {status.type === 'error' && (
            <p className={styles.error} id={`${titleId}-error`} role="alert">
              {status.message}
            </p>
          )}
        </form>
      )}
    </section>
  );
}

interface MailchimpResponse {
  result: 'success' | 'error';
  msg: string;
}

const genericErrorMessage =
  'Something went wrong. Please try again in a moment.';

/**
 * Mailchimp's `post-json` endpoint is undocumented but long-lived.
 * It needs no API key and only speaks JSONP, hence the script tag.
 */
function subscribe(data: FormData): Promise<MailchimpResponse> {
  const callbackName = `mailchimpCallback_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2)}`;
  const url = new URL(newsletterConfig.endpoint);
  for (const [key, value] of data) {
    url.searchParams.set(key, String(value));
  }
  url.searchParams.set('c', callbackName);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const callbacks = window as unknown as Record<string, unknown>;
    const timeout = window.setTimeout(
      () => cleanUp(() => reject(new Error('Mailchimp request timed out'))),
      10_000,
    );

    function cleanUp(settle: () => void) {
      window.clearTimeout(timeout);
      delete callbacks[callbackName];
      script.remove();
      settle();
    }

    callbacks[callbackName] = (response: MailchimpResponse) =>
      cleanUp(() => resolve(response));
    script.onerror = () =>
      cleanUp(() => reject(new Error('Mailchimp request failed')));
    script.src = url.toString();
    document.body.appendChild(script);
  });
}

function toSuccessMessage(msg: string): string {
  return /confirm/i.test(msg)
    ? 'Almost there, check your inbox to confirm.'
    : "You're registered, welcome aboard.";
}

/* Mailchimp's messages are raw English, sometimes with HTML in them. */
function toErrorMessage(msg: string): string {
  if (/already subscribed/i.test(msg)) {
    return "You're already on board.";
  }
  if (/too many/i.test(msg)) {
    return 'Too many attempts with this address. Please try again later.';
  }
  if (/email address|domain/i.test(msg)) {
    return 'Please enter a valid email address.';
  }
  return genericErrorMessage;
}
