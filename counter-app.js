/**
 * Copyright 2026 travisGTHB
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

/**
 * `counter-app`
 * * @demo index.html
 * @element counter-app
 */
export class CounterApp extends DDDSuper(I18NMixin(LitElement)) {

  static get tag() {
    return "counter-app";
  }

  constructor() {
    super();
    this.counter = 10;
    this.min = 10;
    this.max = 25;
    this.title = "Default Counter";
    this.t = this.t || {};
    this.t = {
      ...this.t,
      title: "Title",
    };
    this.registerLocalization({
      context: this,
      localesPath:
        new URL("./locales/counter-app.ar.json", import.meta.url).href +
        "/../",
    });
  }

  // Lit reactive properties
  static get properties() {
    return {
      ...super.properties,
      counter: { type: Number, reflect: true },
      min: { type: Number, reflect: true },
      max: { type: Number, reflect: true },
      title: { type: String },
    };
  }

  // Lit scoped styles
  static get styles() {
    return [super.styles,
    css`
      :host {
        display: block;
        color: var(--ddd-theme-primary);
        background-color: var(--ddd-theme-accent);
        font-family: var(--ddd-font-navigation);
      }
      .wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: var(--ddd-spacing-8);
      }
      h3 span {
        font-size: var(--counter-app-label-font-size, var(--ddd-font-size-s));
      }

      /* Large font size for the number */
      .counter {
        font-size: 64px; 
        font-weight: var(--ddd-font-weight-bold);
        margin-bottom: var(--ddd-spacing-4);
        transition: color 0.3s ease;
      }

      /* Changes color at specific points */
      .wrapper .counter.is-18 { 
        color: var(--ddd-theme-default-original87Pink) !important; 
      }
      .wrapper .counter.is-21 { 
        color: var(--ddd-theme-default-discoveryCoral) !important; 
      }
      .wrapper .counter.at-limit { 
        color: var(--ddd-theme-default-wonderPurple) !important; 
      }
      .buttons {
        display: flex;
        gap: var(--ddd-spacing-4); 
      }

      button {
        padding: var(--ddd-spacing-2) var(--ddd-spacing-4);
        cursor: pointer;
        border: var(--ddd-border-sm);
        background-color: var(--ddd-theme-default-limestoneGray);
      }

      /* Focus and Hover states */
      button:hover, button:focus {
        background-color: var(--ddd-theme-default-beaverBlue);
        color: white;
      }

      button:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
    `];
  }

 get counterClass() {
    const val = parseInt(this.counter);
    if (val === 18) return "is-18";
    if (val === 21) return "is-21";
    if (val === parseInt(this.min) || val === parseInt(this.max)) return "at-limit";
    return "";
  }

  /**
   * Increments or decrements the counter while respecting min/max bounds.
   */
  updateCounter(amount) {
    const newValue = this.counter + amount;
    if (newValue >= this.min && newValue <= this.max) {
      this.counter = newValue;
    }
  }

  /**
   * checks for changes.
   */
  updated(changedProperties) {
    if (super.updated) {
      super.updated(changedProperties);
    }
    if (changedProperties.has('counter') && this.counter === 21) {
      this.makeItRain();
    }
  }

  makeItRain() {
    import("@haxtheweb/multiple-choice/lib/confetti-container.js").then((module) => {
      setTimeout(() => {
        const confetti = this.shadowRoot.querySelector("#confetti");
        if (confetti) {
          confetti.setAttribute("popped", "");
        }
      }, 0);
    });
  }

  render() {
    return html`
      <confetti-container id="confetti">
        <div class="wrapper">
          <div class="counter ${this.counterClass}">${this.counter}</div>
          <div class="buttons">
            <button @click="${() => this.updateCounter(-1)}" ?disabled="${this.counter === this.min}">-</button>
            <button @click="${() => this.updateCounter(1)}" ?disabled="${this.counter === this.max}">+</button>
          </div>
          <slot></slot>
        </div>
      </confetti-container>
    `;
  }
}

globalThis.customElements.define(CounterApp.tag, CounterApp);