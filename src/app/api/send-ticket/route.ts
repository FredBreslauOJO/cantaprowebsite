import { NextResponse } from 'next/server';
import { Resend } from 'resend';


export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) return NextResponse.json({error:'Email unavailable'},{status:503});
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { nome, email, assunto, mensagem } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'CANTA.PRO Tickets <onboarding@resend.dev>', // O e-mail padrão do Resend
      to: 'fred@ojo-studio.com', // Vai direto para a sua caixa!
      subject: `[Novo Ticket] ${assunto} - ${nome}`,
      html: `
        <h2 style="color: #000;">Novo chamado no CANTA.PRO</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Email do Usuário:</strong> ${email}</p>
        <p><strong>Assunto:</strong> ${assunto}</p>
        <hr style="border: 1px solid #ccc;" />
        <p><strong>Mensagem:</strong><br/> ${mensagem.replace(/\n/g, '<br/>')}</p>
        <br/>
        <p><a href="https://canta.pro/admin" style="background: #eab308; color: #000; padding: 10px 20px; text-decoration: none; font-weight: bold;">Acessar Painel de Controle</a></p>
      `
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
