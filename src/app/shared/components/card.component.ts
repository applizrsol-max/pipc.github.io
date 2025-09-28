import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Template 1 -->
    <!-- <div class="grid-container">
      <div class="card">
        <div class="title">{{ title }}</div>
        <div class="icon"><i class="{{ iconClass }}"></i></div>
      </div>
    </div> -->

    <!-- Template 2 -->
    <!-- <div
      class="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition cursor-pointer"
    >
      <div
        class="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex justify-between items-center"
      >
        <span class="text-white font-semibold">{{ title }}</span>
        <span
          class="bg-white text-purple-600 rounded-full p-2 shadow text-xl group-hover:scale-110 transition"
          >📝</span
        >
      </div>
      <div class="p-5">
        <p class="text-sm text-gray-600">Handle procurement & bidding processes</p>
      </div>
    </div> -->

    <!-- Template 3 -->
    <!-- <div
      class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 
         transform transition hover:-rotate-2 hover:scale-105 cursor-pointer"
    >
      <div class="flex items-center gap-4">
        <div class="text-4xl">🏬</div>
        <div>
          <h2 class="font-semibold text-gray-800">{{ title }}</h2>
          <p class="text-xs text-gray-600">Sub Title</p>
        </div>
      </div>
    </div> -->

    <!-- Template 4 -->
    <div
      class="relative bg-white rounded-2xl shadow-md p-6 group hover:shadow-xl transition cursor-pointer"
    >
      <div
        class="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition"
      ></div>

      <div class="relative bg-white rounded-2xl p-6">
        <div class="text-3xl mb-3">💰</div>
        <h2 class="font-bold text-gray-800 mb-1">{{ title }}</h2>
        <p class="text-sm text-gray-500">Manage all financial reports & budgets</p>
      </div>
    </div>
  `,
  styles: [
    `
      @import url('https://pro.fontawesome.com/releases/v6.0.0-beta1/css/all.css');

      .grid-container {
        width: min(60rem, 100%); /* reduced max width */
        margin-inline: auto;
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(18rem, 100%), 1fr)
        ); /* reduced min width */
        gap: 1.5rem; /* smaller gap */
      }

      .card {
        --grad: red, blue;
        padding: 2rem; /* reduced padding */
        background-image: linear-gradient(to bottom left, #e0e4e5, #f2f6f9);
        border-radius: 1.5rem; /* slightly smaller corners */
        gap: 1rem;
        display: grid;
        grid-template: 'title icon' 'content content' 'bar bar' / 1fr auto;
        font-family: system-ui, sans-serif;
        color: #444447;
        box-shadow:
          inset -2px 2px hsl(0 0 100% / 1),
          -15px 15px 30px hsl(0 0 0 / 0.25); /* smaller shadow */
        flex-shrink: 0;
        flex-grow: 0;
        width: 14rem; /* fixed width */
        height: 15rem; /* fixed height */

        .title {
          font-size: 1.25rem; /* smaller font */
          grid-area: title;
          align-self: end;
          text-transform: uppercase;
          font-weight: 500;
          word-break: break-all;
        }

        .icon {
          grid-area: icon;
          font-size: 2.5rem; /* smaller icon */

          > i {
            color: transparent;
            background: linear-gradient(to right, var(--grad));
            background-clip: text;
          }
        }

        .content {
          grid-area: content;

          & > *:first-child {
            margin-top: 0rem;
          }

          & > *:last-child {
            margin-bottom: 0rem;
          }
        }

        &::after {
          content: '';
          grid-area: bar;
          height: 1.5px; /* thinner bar */
          background-image: linear-gradient(90deg, var(--grad));
        }
      }
    `,
  ],
})
export class CardComponent {
  @Input() title = '';
  @Input() iconClass = '';
  @Input() content = '';
  @Input() footer: string | null = null;
  @Input() showAction = false;
  @Input() actionLabel = 'Click';
  @Input() gradientFrom = '#ff0000'; // default red
  @Input() gradientTo = '#0000ff'; // default blue

  @Output() action = new EventEmitter<void>();

  onAction() {
    this.action.emit();
  }
}
