class ProjetoTattoo {
    #nomeProjeto;
    #regiaoCorpo;
    #estilo;
    #tatuador;
    #sessoes;
    #valorInvestido;

    cadastrarProjeto(nomeProjeto, regiaoCorpo, estilo, tatuador, sessoes, valorInvestido){
        this.#nomeProjeto = nomeProjeto;
        this.#regiaoCorpo = regiaoCorpo;
        this.#estilo = estilo;
        this.#tatuador = tatuador;
        this.#sessoes = sessoes;
        this.#valorInvestido = valorInvestido;

        sessionStorage.setItem("nomeProjeto", this.#nomeProjeto);
        sessionStorage.setItem("regiaoCorpo", this.#regiaoCorpo);
        sessionStorage.setItem("estilo", this.#estilo);
        sessionStorage.setItem("tatuador", this.#tatuador);
        sessionStorage.setItem("sessoes", this.#sessoes);
        sessionStorage.setItem("valorInvestido", this.#valorInvestido);
    }

    coletarDados(){
        this.#nomeProjeto = sessionStorage.getItem("nomeProjeto");
        this.#regiaoCorpo = sessionStorage.getItem("regiaoCorpo");
        this.#estilo = sessionStorage.getItem("estilo");
        this.#tatuador = sessionStorage.getItem("tatuador");
        this.#sessoes = Number(sessionStorage.getItem("sessoes"));
        this.#valorInvestido = Number(sessionStorage.getItem("valorInvestido"));
    }

    adicionarSessao(valor){
        this.coletarDados();

        if(valor <= 0){
            return false;
        }

        this.#sessoes++;
        this.#valorInvestido += valor;

        sessionStorage.setItem("sessoes", this.#sessoes);
        sessionStorage.setItem("valorInvestido", this.#valorInvestido);

        return true;
    }

    removerSessao(valor){
        this.coletarDados();

        if(this.#sessoes <= 0){
            return false;
        }

        this.#sessoes--;

        if(valor > 0){
            this.#valorInvestido -= valor;

            if(this.#valorInvestido < 0){
                this.#valorInvestido = 0;
            }
        }

        sessionStorage.setItem("sessoes", this.#sessoes);
        sessionStorage.setItem("valorInvestido", this.#valorInvestido);

        return true;
    }

    getDados(){
        return {
            nomeProjeto: this.#nomeProjeto,
            regiaoCorpo: this.#regiaoCorpo,
            estilo: this.#estilo,
            tatuador: this.#tatuador,
            sessoes: this.#sessoes,
            valorInvestido: this.#valorInvestido
        };
    }
}