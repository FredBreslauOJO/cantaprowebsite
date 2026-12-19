"use client";
import {useCopy} from "@/components/Locale";
import { AlertCircle } from "lucide-react";

export default function TermosPage() {
  const {t}=useCopy();
  return (
    <div className="min-h-screen bg-gray-50 py-32 px-6">
      <div className="max-w-4xl mx-auto">

        {/* CABEÇALHO */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-black">
            {t("Termos de Serviço", "Terms of service", "Términos de servicio")}
          </h1>
          <p className="text-gray-500 font-black tracking-widest uppercase text-sm md:text-base">
            {t("Última versão: 19 de dezembro de 2026.", "Revision: December 19, 2026.", "Versión: 19 de diciembre de 2026.")}
          </p>
        </div>

        {/* ALERTA DE VALIDAÇÃO DENTRO DO APP */}
        <div className="bg-yellow-400 border-4 border-black p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-start gap-4 mb-12">
          <AlertCircle size={32} className="shrink-0 text-black mt-1" strokeWidth={2.5} />
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-black mb-2">
              {t("Documento de Referência", "Reference copy", "Documento de referencia")}
            </h3>
            <p className="text-black font-bold text-base leading-relaxed">
              {t("Este documento está publicado aqui apenas para fins de consulta e transparência. O aceite oficial com validade jurídica destes termos (assim como o registro de consentimento) é feito obrigatoriamente dentro da plataforma, no momento em que você cria sua conta em", "This document is for information and transparency only. Formal legal acceptance and registration of consent take place when you create your account at", "Este documento es solo informativo. La aceptación oficial con validez jurídica y el registro del consentimiento se realizan al crear tu cuenta en")} <a href="https://app.canta.pro" className="underline underline-offset-4 hover:bg-black hover:text-white transition-colors px-1">app.canta.pro</a>.
            </p>
          </div>
        </div>

        {/* CONTEÚDO LEGAL - FORMATADO PARA LEITURA */}
        <article className="card-brutal bg-white p-8 md:p-16 rounded-[2rem]">
          <div className="prose prose-lg max-w-none text-gray-800 font-medium">

            <p className="font-bold text-xl mb-8 border-b-2 border-gray-200 pb-8 leading-relaxed">
              Este contrato de adesão eletrônico regula as condições gerais de utilização do aplicativo web progressivo (PWA) CANTA.PRO, acessível através do endereço eletrônico oficial https://www.canta.pro/, desenvolvido e de propriedade exclusiva da <strong>OJO STUDIO EXPERIÊNCIAS DIGITAIS LTDA</strong>{t(", pessoa jurídica de direito privado inscrita no CNPJ sob o nº", ", a private legal entity registered under Brazilian CNPJ no.", ", entidad de derecho privado inscrita en el CNPJ con el número")} <strong>58.505.369/0001-36</strong>{t(", com sede na Rua Maria da Glória dos Santos Antunes, 1116, Residencial Villaggio, Bauru - SP, CEP 17018-821. Ao efetuar o cadastro, acessar a plataforma ou utilizar qualquer funcionalidade, o usuário adere integralmente a este documento.", ", headquartered at Rua Maria da Glória dos Santos Antunes, 1116, Residencial Villaggio, Bauru - SP, 17018-821. Registration, access or use constitutes acceptance of this document in full.", ", con sede en Rua Maria da Glória dos Santos Antunes, 1116, Residencial Villaggio, Bauru - SP, 17018-821. Al registrarse, acceder o utilizar la plataforma, el usuario acepta íntegramente este documento.")}
            </p>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 1 — Das Definições e do Objeto do Contrato", "Clause 1 — Definitions and scope", "Cláusula 1 — Definiciones y objeto")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Natureza do Serviço:", "Nature of service:", "Naturaleza del servicio:")}</strong> {t("O CANTA.PRO consiste em um utilitário computacional em nuvem estruturado como Progressive Web Application (PWA) de teleprompting profissional e gestão técnica de repertórios musicais.", "CANTA.PRO is a cloud-based progressive web app (PWA) for professional teleprompting and setlist management.", "CANTA.PRO es una aplicación web progresiva (PWA) en la nube para teleprónter profesional y gestión de repertorios.")}</li>
              <li><strong>{t("Inexistência de Distribuição:", "No distribution:", "Sin distribución:")}</strong> {t("A OJO STUDIO e o CANTA.PRO não atuam como agregadora, editora ou distribuidora de música. Fornecemos única e exclusivamente uma ferramenta de processamento lógico de dados de texto inseridos voluntariamente pelo usuário.", "OJO STUDIO and CANTA.PRO do not aggregate, publish or distribute music. We provide only a tool for processing text voluntarily entered by the user.", "OJO STUDIO y CANTA.PRO no agregan, editan ni distribuyen música. Solo proporcionamos una herramienta para procesar texto introducido voluntariamente por el usuario.")}</li>
              <li><strong>{t("Concessão de Licença:", "License:", "Licencia:")}</strong> {t("Concede-se uma licença de uso limitada, revogável e intransferível para uso do software (SaaS), sem transferência de direito autoral ou código-fonte.", "A limited, revocable, nontransferable SaaS license is granted without transfer of copyright or source code.", "Se concede una licencia SaaS limitada, revocable e intransferible, sin cesión de derechos de autor ni código fuente.")}</li>
              <li><strong>{t("Estrutura dos Planos:", "Plans:", "Planes:")}</strong> {t("O Free inclui 10 letras, 5 downloads por conta sem renovação e um repertório próprio compartilhável, além de convites recebidos. Pro remove esses limites.", "Free includes 10 lyrics, 5 lifetime downloads and one shareable setlist plus invitations. Pro removes these limits.", "Free incluye 10 letras, 5 descargas sin renovación y un repertorio propio más invitaciones. Pro elimina estos límites.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 2 — Do Cadastro e do Acesso", "Clause 2 — Registration and access", "Cláusula 2 — Registro y acceso")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Requisitos:", "Requirements:", "Requisitos:")}</strong> {t("O acesso ocorre via link de autenticação direta (magic link) ou integração Google. O usuário garante a autenticidade das informações.", "Access is via magic link or Google. Users warrant that their information is authentic.", "El acceso se realiza por enlace de autenticación o Google. El usuario garantiza la autenticidad de sus datos.")}</li>
              <li><strong>{t("Segurança:", "Security:", "Seguridad:")}</strong> {t("A conta é pessoal e intransferível, sendo o usuário o único responsável pela confidencialidade de suas credenciais.", "Accounts are personal and nontransferable. Users alone are responsible for keeping credentials confidential.", "La cuenta es personal e intransferible. Solo el usuario responde de la confidencialidad de sus credenciales.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 3 — Cobrança, Renovação e Arrependimento", "Clause 3 — Billing, renewal and withdrawal", "Cláusula 3 — Cobro, renovación y desistimiento")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Cobrança:", "Billing:", "Cobro:")}</strong> {t("As assinaturas são faturadas de forma recorrente e antecipada via Stripe (Pix ou Cartão).", "Subscriptions are billed in advance on a recurring basis via Stripe (Pix or card).", "Las suscripciones se cobran por adelantado de forma recurrente mediante Stripe (Pix o tarjeta).")}</li>
              <li><strong>{t("Renovação Automática:", "Automatic renewal:", "Renovación automática:")}</strong> {t("As assinaturas renovam-se automaticamente. O usuário pode cancelar a qualquer momento no painel, sem multas residuais.", "Subscriptions renew automatically. Cancel anytime from the dashboard without penalty.", "La renovación es automática. Se puede cancelar en cualquier momento desde el panel sin penalización.")}</li>
              <li><strong>{t("Direito de Arrependimento:", "Right of withdrawal:", "Derecho de desistimiento:")}</strong> {t("Em cumprimento ao artigo 49 do CDC, o usuário pode desistir da contratação em até 7 dias corridos da confirmação do primeiro pagamento, com estorno integral.", "Under article 49 of Brazil’s Consumer Protection Code, users may withdraw within 7 calendar days of first payment confirmation for a full refund.", "Según el artículo 49 del CDC brasileño, se puede desistir hasta 7 días naturales después de la confirmación del primer pago con reembolso íntegro.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 4 — Da Propriedade Intelectual", "Clause 4 — Intellectual property", "Cláusula 4 — Propiedad intelectual")}</h2>
            <p className="mb-4">{t("Todos os direitos sobre o código-fonte, arquitetura de timecode, algoritmos e interface visual pertencem exclusivamente à OJO STUDIO. É absolutamente vedado:", "OJO STUDIO exclusively owns the source code, timecode architecture, algorithms and interface. The following are prohibited:", "OJO STUDIO es titular exclusivo del código, arquitectura de tiempos, algoritmos e interfaz. Se prohíbe:")}</p>
            <ul className="space-y-4 list-disc pl-6">
              <li>{t("Realizar engenharia reversa, desmontagem ou obter o código-fonte.", "Reverse engineering, disassembly or obtaining source code.", "La ingeniería inversa, el desmontaje o la obtención del código fuente.")}</li>
              <li>{t("Desenvolver ou comercializar softwares derivados baseados no conjunto visual (trade dress) do CANTA.PRO.", "Developing or selling derivative software based on CANTA.PRO’s trade dress.", "Desarrollar o vender software derivado de la apariencia de CANTA.PRO.")}</li>
              <li>{t("Remover ou mascarar identificações de marca registrada e avisos de copyright.", "Removing or concealing trademark or copyright notices.", "Eliminar u ocultar marcas registradas o avisos de derechos de autor.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 5 — Conteúdo do Usuário e Terceiros", "Clause 5 — User and third-party content", "Cláusula 5 — Contenido del usuario y de terceros")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Responsabilidade Exclusiva:", "Sole responsibility:", "Responsabilidad exclusiva:")}</strong> {t("O CANTA.PRO não monitora os textos e cifras cadastrados. Todo o conteúdo é de responsabilidade estrita do usuário gerador.", "CANTA.PRO does not monitor text or chords. Users are solely responsible for their content.", "CANTA.PRO no supervisa textos ni acordes. El usuario es el único responsable de su contenido.")}</li>
              <li><strong>{t("Garantias do Usuário:", "User warranties:", "Garantías del usuario:")}</strong> {t("O usuário declara possuir as licenças de direitos autorais ou enquadrar-se nas exceções legais de cópia privada para o material registrado.", "Users declare they hold the necessary copyright licenses or qualify for statutory private-copy exceptions.", "El usuario declara poseer las licencias necesarias o acogerse a excepciones legales de copia privada.")}</li>
              <li><strong>{t("APIs de Terceiros:", "Third-party APIs:", "API de terceros:")}</strong> {t("O aplicativo atua como um cliente neutro na importação de dados externos (Vagalume, LRCLIB), não se responsabilizando por interrupções ou pela conformidade dessas bases.", "The app acts as a neutral client importing external data (Vagalume, LRCLIB) and is not responsible for interruptions or compliance of these databases.", "La app es un cliente neutral al importar datos externos (Vagalume, LRCLIB) y no responde por interrupciones ni por la conformidad de estas bases.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 6 — Notificação e Retirada (Notice and Takedown)", "Clause 6 — Notice and takedown", "Cláusula 6 — Notificación y retirada")}</h2>
            <p className="mb-4">{t("A OJO STUDIO adota conduta rígida de respeito à propriedade intelectual (Art. 19, MCI). Denúncias formais de violação devem ser enviadas para:", "OJO STUDIO strictly respects intellectual property (Art. 19, MCI). Send formal reports to:", "OJO STUDIO respeta la propiedad intelectual (art. 19, MCI). Envía denuncias formales a:")}</p>
            <div className="bg-gray-100 p-4 border-l-4 border-black font-bold my-4">
              {t("E-mail de Conformidade: app@canta.pro", "Compliance email: app@canta.pro", "Correo de cumplimiento: app@canta.pro")}
            </div>
            <p>{t("O reclamante deve enviar a indicação precisa da obra, URL do setlist público, dados de contato e declaração formal de titularidade. Links denunciados preventivamente serão suspensos em até 48 horas caso não haja comprovação de uso legítimo.", "Identify the work, public setlist URL and contact details and provide a formal declaration of ownership. Reported links will be suspended preventively within 48 hours absent proof of legitimate use.", "Indica la obra, URL del repertorio público y datos de contacto y aporta una declaración formal de titularidad. Los enlaces denunciados se suspenderán preventivamente en 48 horas sin prueba de uso legítimo.")}</p>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 7 — Limitação de Responsabilidade e SLA", "Clause 7 — Liability limits and SLA", "Cláusula 7 — Límites de responsabilidad y SLA")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Inexistência de Infalibilidade:", "No guarantee of infallibility:", "Sin garantía de infalibilidad:")}</strong> {t("O software em nuvem não é isento de falhas fortuitas ou indisponibilidades.", "Cloud software may experience outages or unexpected faults.", "El software en la nube puede sufrir fallos o interrupciones.")}</li>
              <li><strong>{t("Exclusão de Danos:", "Exclusion of damages:", "Exclusión de daños:")}</strong> {t("Não somos responsáveis por perda de cachês, atrasos de shows ou falhas de hardware/conexão durante apresentações ao vivo.", "We are not responsible for lost fees, delayed shows or hardware or connection failures during performances.", "No respondemos por pérdida de honorarios, retrasos ni fallos de equipo o conexión durante actuaciones.")}</li>
              <li><strong>{t("Teto Indenizatório:", "Liability cap:", "Límite indemnizatorio:")}</strong> {t("A responsabilidade indenizatória máxima assumida pela plataforma é limitada ao valor correspondente à somatória das mensalidades pagas pelo usuário nos últimos 12 (doze) meses.", "Maximum liability is limited to the monthly fees paid by the user in the previous 12 months.", "La indemnización máxima se limita a las cuotas pagadas por el usuario en los últimos 12 meses.")}</li>
            </ul>

            <h2 className="text-2xl font-black uppercase tracking-tight text-black mt-12 mb-6">{t("Cláusula 8 — Lei Aplicável e Foro", "Clause 8 — Applicable law and venue", "Cláusula 8 — Ley aplicable y jurisdicción")}</h2>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>{t("Relações de Consumo:", "Consumer relations:", "Relaciones de consumo:")}</strong> {t("Faculta-se ao usuário consumidor eleger o foro de seu domicílio.", "Consumers may choose the court of their domicile.", "El consumidor puede elegir el foro de su domicilio.")}</li>
              <li><strong>{t("Relações B2B e Parcerias:", "B2B and partnerships:", "Relaciones B2B y asociaciones:")}</strong> {t("Elege-se de forma exclusiva o foro da Comarca de Bauru / SP para dirimir litígios de natureza comercial ou institucional.", "Commercial and institutional disputes are subject to the exclusive jurisdiction of Bauru, SP.", "Los litigios comerciales e institucionales se someten exclusivamente al foro de Bauru, SP.")}</li>
            </ul>

          </div>
        </article>

      </div>
    </div>
  );
}
