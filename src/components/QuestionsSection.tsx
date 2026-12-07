import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageCircle, Send, Loader2, RotateCcw, Leaf } from 'lucide-react';
import { questionSchema } from '../../supabase/functions/arece-questions/validation';

type Message = { role: 'user' | 'assistant'; content: string };
const suggestions = ['Quais ingredientes são informados no site?', 'O site explica como aplicar o Arecê?', 'Como a Arecê cuida da sustentabilidade?'];

export default function QuestionsSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const busy = useRef(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  async function send(value = question) {
    if (busy.current) return;
    const text = value.trim();
    const history: Message[] = [...messages, { role: 'user', content: text }];
    if (!questionSchema.safeParse({ messages: history }).success) {
      setError('Escreva uma pergunta de até 1.000 caracteres. Se a conversa estiver muito longa, inicie uma nova.');
      return;
    }
    busy.current = true;
    setLoading(true); setError(''); setQuestion('');
    setMessages([...history, { role: 'assistant', content: '' }]);
    let answer = '';
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/arece-questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
        body: JSON.stringify({ messages: history }),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error || 'O assistente está indisponível. Tente novamente mais tarde.');
      }
      if (!response.body) throw new Error('Não foi possível receber a resposta.');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = ''; let done = false;
      const processLine = (line: string) => {
        if (!line.trim()) return;
        const event: { delta?: string; done?: boolean; error?: string } = JSON.parse(line);
        if (event.error) throw new Error(event.error);
        if (event.delta) {
          answer += event.delta;
          setMessages([...history, { role: 'assistant', content: answer }]);
        }
        if (event.done) done = true;
      };
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        let end: number;
        while ((end = buffer.indexOf('\n')) !== -1) {
          processLine(buffer.slice(0, end)); buffer = buffer.slice(end + 1);
        }
      }
      buffer += decoder.decode(); processLine(buffer);
      if (!done || !answer) throw new Error('A resposta não foi concluída. Tente novamente quando desejar.');
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Não foi possível responder. Tente novamente mais tarde.');
      // Preserve partial output; failed turns are not sent as complete history.
      setMessages(messages);
      setQuestion(text);
      if (answer) setError(`A resposta foi interrompida: ${answer}\n\nSua pergunta foi preservada. Tente novamente quando desejar.`);
    } finally { busy.current = false; setLoading(false); }
  }

  return <section id="duvidas" aria-labelledby="questions-title" className="py-24 bg-muted/30">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="text-center mb-10">
        <span className="inline-flex gap-2 items-center text-accent font-semibold uppercase tracking-wider text-sm"><MessageCircle size={18} /> Vamos conversar</span>
        <h2 id="questions-title" className="text-3xl md:text-5xl font-display text-primary mt-3 mb-4">Suas dúvidas sobre Arecê</h2>
        <p className="text-foreground/70 max-w-2xl mx-auto">Ingredientes, modo de uso e sustentabilidade: pergunte ao nosso assistente de IA, que responde com base nas informações deste site.</p>
      </div>
      <div className="bg-background rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 md:px-8 py-5 border-b border-border bg-primary/5">
          <div className="flex items-center gap-3"><Leaf className="text-primary shrink-0" size={22} /><div><p className="font-semibold text-primary">Assistente Arecê</p><p className="text-xs text-foreground/60">Respostas com inteligência artificial</p></div></div>
          {messages.length > 0 && <button type="button" disabled={loading} onClick={() => { setMessages([]); setError(''); setQuestion(''); inputRef.current?.focus(); }} className="text-sm text-primary inline-flex items-center gap-2 disabled:opacity-50"><RotateCcw size={16} /> Nova conversa</button>}
        </div>
        <div className="p-5 md:p-8 space-y-5 max-h-[480px] overflow-y-auto" role="log" aria-label="Conversa com o assistente">
          {messages.length === 0 && <div><p className="text-foreground/80 mb-4">Olá! O que você gostaria de saber sobre nosso perfume sólido?</p><div className="flex flex-wrap gap-2">{suggestions.map(suggestion => <button type="button" key={suggestion} disabled={loading} onClick={() => send(suggestion)} className="text-left text-sm px-4 py-3 rounded-2xl border border-primary/20 text-primary hover:bg-primary/5 transition-colors disabled:opacity-50">{suggestion}</button>)}</div></div>}
          {messages.map((message, index) => <div key={index} className={`rounded-2xl p-4 ${message.role === 'user' ? 'bg-primary/10 ml-5 md:ml-16' : 'bg-muted/50 mr-5 md:mr-16'}`}>
            <p className="text-xs font-semibold text-primary mb-2">{message.role === 'user' ? 'Você' : 'Assistente Arecê'}</p>
            <div className="prose prose-sm max-w-none text-foreground/80 prose-a:text-primary prose-p:my-2 break-words"><ReactMarkdown components={{ a: ({ children, href }) => ['#inicio', '#produto', '#diferenciais', '#missao'].includes(href || '') ? <a href={href}>{children}</a> : <span>{children}</span>, img: () => null }}>{message.content}</ReactMarkdown></div>
            {message.role === 'assistant' && !message.content && loading && <p className="flex gap-2 items-center text-sm text-primary" role="status"><Loader2 size={16} className="animate-spin" /> Consultando as informações do site…</p>}
          </div>)}
        </div>
        <form onSubmit={event => { event.preventDefault(); send(); }} className="px-5 md:px-8 pb-6">
          {error && <p role="alert" className="text-sm text-destructive mb-3 whitespace-pre-wrap">{error}</p>}
          <label htmlFor="product-question" className="block text-sm font-medium text-primary mb-2">Sua pergunta sobre Arecê</label>
          <textarea ref={inputRef} id="product-question" value={question} onChange={event => setQuestion(event.target.value)} maxLength={1000} disabled={loading} rows={3} placeholder="Escreva sua dúvida aqui…" className="w-full rounded-2xl border border-input bg-background p-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 resize-y" />
          <div className="flex items-center justify-between gap-3 mt-3"><span className="text-xs text-foreground/60">{question.length}/1.000 caracteres</span><button type="submit" disabled={loading || !question.trim()} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 font-semibold text-sm disabled:opacity-50 hover:bg-primary/90 transition-colors">{loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}{loading ? 'Respondendo…' : 'Enviar pergunta'}</button></div>
          <p className="text-xs text-foreground/60 mt-4 leading-relaxed">A IA pode cometer erros e não substitui orientação profissional. Não envie dados pessoais. Quando uma informação não estiver publicada, confirme com <a className="text-primary underline" href="mailto:arece.cosmeticos@gmail.com">a equipe Arecê</a>. A conversa fica apenas nesta página e é apagada ao recarregar.</p>
        </form>
      </div>
    </div>
  </section>;
}
