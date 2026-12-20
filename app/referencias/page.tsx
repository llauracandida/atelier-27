"use client";

import { useRef, useState } from "react";
import Link from "next/link";

type SelectedFile = {
id: number;
file: File;
preview: string;
};

export default function Referencias() {
const [files, setFiles] = useState<SelectedFile[]>([]);
const [finished, setFinished] = useState(false);
const [dragging, setDragging] = useState(false);
const inputRef = useRef<HTMLInputElement>(null);

function addFiles(selected: FileList | null) {
if (!selected) return;

const allowed = Array.from(selected).filter(
  (file) =>
    file.type.startsWith("image/") ||
    file.type === "application/pdf"
);

const newFiles = allowed.map((file) => ({
  id: Math.random(),
  file,
  preview: file.type.startsWith("image/")
    ? URL.createObjectURL(file)
    : "",
}));

setFiles((previous) => [...previous, ...newFiles]);
setFinished(false);

}

function removeFile(id: number) {
setFiles((previous) => {
const file = previous.find((item) => item.id === id);
if (file?.preview) URL.revokeObjectURL(file.preview);
return previous.filter((item) => item.id !== id);
});
}

function finish() {
setFinished(true);
}

return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292B27]">
<header className="flex flex-col gap-4 border-b border-[#292B27]/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-16">
<Link href="/" className="w-fit text-xl tracking-[0.2em]">
ATELIER <span className="text-[#606B4C]">27</span>
</Link>

    <Link
      href="/"
      className="w-fit text-[10px] tracking-[0.2em] transition hover:text-[#606B4C]"
    >
      VOLTAR AO INÍCIO
    </Link>
  </header>

  <section className="px-5 py-14 sm:px-8 sm:py-16 md:px-16 md:py-24">
    <div className="mx-auto max-w-5xl">
      <p className="mb-5 text-[10px] tracking-[0.3em] text-[#606B4C] sm:mb-6">
        ATELIER 27 — MATERIAL DE PROJETO
      </p>

      <h1 className="max-w-3xl font-serif text-4xl leading-[1.15] sm:text-5xl md:text-7xl">
        Ideias também podem ser{" "}
        <span className="italic text-[#606B4C]">compartilhadas.</span>
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-7 text-[#77766B] sm:mt-7">
        Fotografias, plantas, referências e inspirações ajudam a dar
        forma à sua visão. Reúna aqui os materiais que gostaria de
        compartilhar conosco.
      </p>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
        <div className="min-w-0">
          {!finished ? (
            <>
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  addFiles(event.dataTransfer.files);
                }}
                onClick={() => inputRef.current?.click()}
                className={`flex min-h-[250px] cursor-pointer flex-col items-center justify-center border border-dashed p-6 text-center transition sm:min-h-[300px] sm:p-8 ${
                  dragging
                    ? "border-[#606B4C] bg-[#606B4C]/10"
                    : "border-[#827B6B]/50 bg-white/40 hover:border-[#606B4C]"
                }`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#606B4C]/40 text-3xl font-light text-[#606B4C] sm:mb-6 sm:h-16 sm:w-16">
                  +
                </div>

                <h2 className="font-serif text-xl italic sm:text-2xl">
                  Adicione seus arquivos
                </h2>

                <p className="mt-3 max-w-xs text-xs leading-6 text-[#827B6B]">
                  Arraste os arquivos até aqui ou clique para selecionar.
                </p>

                <span className="mt-6 text-[9px] tracking-[0.2em] text-[#606B4C]">
                  SELECIONAR ARQUIVOS
                </span>

                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(event) => {
                    addFiles(event.target.files);
                    event.target.value = "";
                  }}
                />
              </div>

              <div className="mt-5 flex flex-col gap-2 text-[9px] tracking-[0.12em] text-[#827B6B] sm:flex-row sm:flex-wrap sm:justify-between">
                <span>FORMATOS: JPG, PNG, WEBP E PDF</span>
                <span>{files.length} ARQUIVO(S) SELECIONADO(S)</span>
              </div>

              {files.length > 0 && (
                <div className="mt-10 sm:mt-12">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#292B27]/15 pb-4">
                    <h3 className="font-serif text-xl sm:text-2xl">
                      Materiais selecionados
                    </h3>

                    <span className="text-[10px] text-[#827B6B]">
                      {files.length} ITENS
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                    {files.map((item) => (
                      <div
                        key={item.id}
                        className="flex min-w-0 items-center gap-3 border border-[#292B27]/10 bg-white/50 p-3 sm:gap-4"
                      >
                        {item.preview ? (
                          <img
                            src={item.preview}
                            alt={item.file.name}
                            className="h-16 w-16 shrink-0 object-cover sm:h-20 sm:w-20"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#D9CFB9] font-serif text-xl sm:h-20 sm:w-20">
                            PDF
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs">
                            {item.file.name}
                          </p>

                          <p className="mt-2 text-[10px] text-[#827B6B]">
                            {(item.file.size / 1024 / 1024).toFixed(2)} MB
                          </p>

                          <button
                            type="button"
                            onClick={() => removeFile(item.id)}
                            className="mt-3 text-[9px] tracking-widest text-[#606B4C] hover:underline"
                          >
                            REMOVER
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={finish}
                disabled={files.length === 0}
                className="mt-8 min-h-14 w-full bg-[#606B4C] px-5 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#4C573B] disabled:cursor-not-allowed disabled:opacity-40 sm:mt-10 sm:px-7"
              >
                CONCLUIR DEMONSTRAÇÃO
              </button>
            </>
          ) : (
            <div className="border border-[#292B27]/15 bg-white/50 px-5 py-16 text-center sm:px-8 sm:py-20">
              <span className="font-serif text-5xl italic text-[#606B4C]">
                27
              </span>

              <h2 className="mt-6 font-serif text-3xl italic sm:text-4xl">
                Materiais organizados.
              </h2>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77766B]">
                Você selecionou {files.length} arquivo(s). Esta é uma
                demonstração visual: os materiais permanecem apenas
                nesta sessão e não foram enviados ao escritório.
              </p>

              <button
                type="button"
                onClick={() => setFinished(false)}
                className="mt-9 min-h-12 border border-[#606B4C] px-6 py-4 text-[10px] tracking-[0.2em] text-[#606B4C] transition hover:bg-[#606B4C] hover:text-white sm:px-8"
              >
                VOLTAR AOS ARQUIVOS
              </button>
            </div>
          )}
        </div>

        <aside className="border-t border-[#292B27]/20 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="text-[10px] tracking-[0.2em] text-[#606B4C]">
            GUIA DE REFERÊNCIAS
          </p>

          <div className="mt-7 grid gap-7 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8">
            <div>
              <span className="font-serif text-2xl italic">01</span>
              <h3 className="mt-2 text-xs">Fotografias</h3>
              <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                Imagens atuais do espaço, ambientes ou terrenos.
              </p>
            </div>

            <div>
              <span className="font-serif text-2xl italic">02</span>
              <h3 className="mt-2 text-xs">Inspirações</h3>
              <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                Referências de arquitetura, cores, móveis e materiais.
              </p>
            </div>

            <div>
              <span className="font-serif text-2xl italic">03</span>
              <h3 className="mt-2 text-xs">Documentos</h3>
              <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                Plantas, desenhos técnicos e arquivos em PDF.
              </p>
            </div>
          </div>

          <div className="mt-9 border-t border-[#292B27]/15 pt-6 lg:mt-12">
            <p className="font-serif text-xl italic text-[#606B4C]">
              Cada detalhe importa.
            </p>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <footer className="flex flex-col gap-3 border-t border-[#292B27]/15 px-5 py-6 text-[9px] tracking-[0.2em] text-[#827B6B] sm:px-8 md:flex-row md:justify-between md:px-16">
    <span>© 2026 ATELIER 27</span>
    <span>ARCHITECTURE WITH IDENTITY.</span>
  </footer>
</main>

);
}