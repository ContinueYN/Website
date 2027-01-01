<template>
  <section :id="isMobile ? 'home' : undefined" class="hero" ref="heroRef">

    <div class="container">
      <div class="hero-card-slot" ref="slotRef">
      <div class="hero-content" data-gleam ref="cardRef">
        <!-- 玻璃只负责底板，加载或降级都不重建头像、画布和摆钟。 -->
        <component v-if="isMobile" :is="glass?.GlassCard ?? 'div'" aria-hidden="true"
          class="hero-glass" v-bind="glass ? heroOptics : {}" />
        <div class="hero-text">
          <h1 class="hero-title fade-in-up" aria-label="你好，我是余诺">
            <span class="hello-line">HELLO, I'M</span>
            <span class="calligraphy-line">
              <!-- 余字书法笔画轮廓（内联路径数据，JS 驱动描边绘制） -->
              <svg ref="yuSvg" class="yu animated-svg" viewBox="0 0 121 110">
                <defs>
                  <linearGradient id="yuGrad" gradientUnits="userSpaceOnUse" x1="60" y1="10" x2="470" y2="520">
                    <stop offset="0" class="yu-stop-a" />
                    <stop offset="1" class="yu-stop-b" />
                  </linearGradient>
                </defs>
                <g transform="scale(0.171,0.171) translate(63,63)">
                  <path d="M 292.5 12.2 L 288.45 5.1 L 281.35 1.55 L 278.4 0.5 L 275.85 0 L 269.75 0 L 264.7 1 L 254 5.6 L 244.35 12.7 L 240.3 16.75 L 239.3 24.9 L 237.75 31 L 236.75 33 L 234.2 41.05 L 221.5 63.9 L 221 65.4 L 220 66.95 L 216.45 70.5 L 215.4 72 L 215.4 74.05 L 215.95 76.6 L 213.9 77.6 L 212.45 79.15 L 207.4 86.75 L 205.85 88.25 L 204.35 90.3 L 203.85 93.35 L 202.8 95.9 L 195.7 108.6 L 195.2 111.1 L 192.15 113.65 L 189.6 116.7 L 187.6 120.25 L 180.5 137.55 L 166.75 156.85 L 163.2 162.9 L 162.7 165.35 L 159.65 171.95 L 147.45 187.2 L 145.05 191.25 L 144 193.8 L 143.5 196.35 L 141.5 197.35 L 139.95 199.4 L 138.95 201.4 L 136.9 208 L 135.9 209.55 L 132.85 212.6 L 131.3 214.6 L 127.75 222.25 L 126.75 223.75 L 125.25 225.3 L 123.2 229.85 L 106.95 254.25 L 105.4 258.8 L 97.8 265.4 L 79.1 291.8 L 75.55 294.35 L 73 297.3 L 67.95 307.95 L 63.35 314.55 L 58.3 318.6 L 56.75 320.65 L 52.7 327.75 L 51.2 329.8 L 49.15 331.85 L 46.6 333.35 L 46.1 334.35 L 46.1 338.45 L 45.6 339.45 L 44.6 340.45 L 43.55 342 L 36.45 348.6 L 35.45 350.1 L 34.95 352.15 L 33.9 354.15 L 31.9 355.7 L 24.8 362.8 L 22.75 366.85 L 20.2 367.35 L 17.65 368.4 L 16.15 369.9 L 14.1 371.45 L 8.65 380.6 L 8.1 384.65 L 5.05 396.85 L 2.05 403.45 L 1 406.5 L 0 414.1 L 0.5 417.65 L 1.5 421.2 L 3.05 424.75 L 6.6 425.25 L 10.15 425.25 L 13.2 424.25 L 14.6 423.25 L 15.65 422.2 L 19.2 417.65 L 46.6 387.7 L 48.65 382.1 L 54.25 372.95 L 72 352.15 L 72 349.1 L 73 346.55 L 75.05 344.5 L 77.1 343 L 81.05 338.95 L 82.55 336.9 L 83.6 334.35 L 89.7 329.3 L 94.75 323.2 L 116.6 290.8 L 121.65 285.2 L 124.2 280.15 L 139.95 257.3 L 144.5 247.1 L 149 242.05 L 153.05 233.4 L 157.1 228.35 L 160.65 226.3 L 161.7 222.75 L 163.2 219.7 L 171.35 208.5 L 173.35 201.9 L 175.9 199.9 L 179.95 194.3 L 184.05 184.65 L 188.1 179.05 L 190.65 176.55 L 192.15 174 L 198.75 158.35 L 200.8 156.3 L 200.8 154.3 L 200.3 152.75 L 200.3 150.2 L 200.8 149.2 L 201.8 148.7 L 202.8 148.7 L 204.35 149.2 L 204.85 148.2 L 205.85 146.65 L 207.9 145.15 L 208.9 144.15 L 209.45 142.6 L 209.45 141.6 L 208.9 140.05 L 210.45 136.5 L 212.45 133.95 L 221.5 120.75 L 236.25 95.9 L 241.3 89.3 L 252 68.95 L 253 65.9 L 283.85 32.5 L 293 20.3 L 293.5 17.8 L 293.5 15.75 L 292.5 12.2"></path>
                  <path d="M 522.25 147.7 L 518.2 145.65 L 509.05 142.6 L 499.4 142.1 L 487.2 135.5 L 452.8 126.35 L 446.2 123.8 L 435.5 121.3 L 414.7 114.15 L 388.4 108.05 L 371.1 106.55 L 367.55 104 L 365.55 103 L 363.5 103 L 359.95 100.95 L 355.9 99.45 L 340.75 97.9 L 337.2 96.9 L 333.65 94.85 L 328.55 93.85 L 318.9 93.85 L 316.9 92.85 L 314.85 91.3 L 310.8 91.3 L 301.65 94.35 L 297.6 94.85 L 307.75 102.5 L 323 111.65 L 340.25 118.25 L 343.8 121.3 L 351.8 125.85 L 355.9 127.35 L 369.1 130.95 L 373.65 132.95 L 377.2 136.5 L 391.45 143.1 L 406.15 148.7 L 415.7 154.3 L 428.9 159.85 L 436 161.9 L 439.6 164.45 L 456.85 174 L 476.65 182.1 L 479.1 183.65 L 480.6 185.15 L 483.65 189.75 L 484.65 192.25 L 485.2 195.3 L 482.15 196.35 L 478.7 196.35 L 477.15 196.85 L 475.65 197.85 L 475.1 199.4 L 475.1 201.9 L 486.2 205.5 L 506 217.15 L 515.15 223.75 L 517.7 224.25 L 519.2 224.75 L 521.25 227.8 L 521.75 229.85 L 523.25 231.4 L 524.8 231.9 L 526.8 231.9 L 534.45 237.45 L 543.05 241.55 L 547.55 242.55 L 556.7 242.05 L 561.25 240 L 561.75 237.45 L 562.8 234.95 L 566.35 230.85 L 567.35 228.85 L 568.85 226.8 L 568.85 224.25 L 568.35 221.75 L 571.9 198.85 L 574.95 191.75 L 572.45 185.15 L 568.85 179.05 L 554.15 163.45 L 535.95 150.2 L 531.4 150.2 L 522.25 147.7"></path>
                  <path d="M 329.6 238.5 L 326 235.45 L 319.95 230.85 L 317.9 228.85 L 316.4 226.3 L 315.35 220.2 L 318.4 200.4 L 318.4 194.3 L 317.4 191.25 L 315.85 188.2 L 313.85 186.2 L 312.8 183.65 L 311.3 181.6 L 309.75 180.1 L 307.75 179.05 L 304.2 178.05 L 300.1 177.55 L 286.9 177.55 L 282.85 176.55 L 280.3 175.5 L 278.4 174 L 276.35 173 L 275.35 173 L 273.3 173.5 L 270.25 178.05 L 267.7 183.65 L 267.2 187.7 L 267.2 192.25 L 270.75 209.05 L 271.3 218.15 L 273.3 221.75 L 273.3 224.25 L 272.3 225.3 L 261.1 222.75 L 250.95 216.65 L 233.2 200.9 L 235.2 215.65 L 237.25 223.25 L 240.3 229.85 L 243.85 231.9 L 267.7 252.7 L 268.75 256.25 L 269.25 259.8 L 268.25 266.4 L 264.15 279.1 L 266.2 280.65 L 267.2 281.65 L 268.25 284.7 L 267.7 287.25 L 264.7 297.8 L 264.7 299.3 L 265.7 302.9 L 266.7 304.4 L 266.7 306.95 L 265.7 308.45 L 264.15 309.5 L 262.15 310 L 260.1 311 L 258.6 311.5 L 257.05 313.05 L 256.05 315.05 L 250.45 312.55 L 247.4 312.55 L 235.2 315.05 L 232.2 315.05 L 231.15 313.55 L 231.15 312.55 L 231.65 311 L 232.7 310 L 234.7 307.45 L 235.75 304.4 L 221 314.55 L 216.45 319.65 L 214.9 323.2 L 215.95 332.35 L 215.95 342.5 L 214.9 346.05 L 214.4 349.6 L 214.4 353.15 L 214.9 356.2 L 219.5 367.9 L 219.5 369.9 L 220 371.45 L 220.5 372.45 L 221.5 373.45 L 223.55 375 L 231.65 377 L 233.7 378.55 L 235.75 380.6 L 240.8 381.6 L 243.35 381.1 L 249.95 379.05 L 254 377 L 258.6 377 L 260.6 378.55 L 261.65 379.55 L 262.15 380.6 L 263.15 381.6 L 262.15 383.65 L 262.15 385.15 L 262.65 388.7 L 262.65 392.25 L 258.6 404.95 L 258.1 408.5 L 258.6 412.05 L 258.6 413.1 L 256.55 416.65 L 255.55 417.65 L 255.55 419.7 L 256.05 421.2 L 253.5 434.8 L 251.45 439.4 L 246.9 440.9 L 231.65 442.95 L 206.9 441.4 L 202.8 439.9 L 198.75 437.35 L 195.7 434.8 L 189.6 427.7 L 185.05 419.7 L 184.05 414.1 L 175.4 397.85 L 162.2 380.6 L 156.1 376 L 152.05 374 L 149.5 374 L 148 374.5 L 146.95 375 L 146.05 382.1 L 146.95 406.5 L 149.5 417.65 L 149 420.2 L 148 422.2 L 146.45 430.75 L 147.45 438.9 L 149.5 447 L 149 455.65 L 151.55 458.7 L 153.05 461.75 L 161.2 482.05 L 166.75 494.25 L 171.85 499.3 L 174.4 501.35 L 181 503.9 L 184.05 503.9 L 186.55 502.85 L 191.15 499.8 L 195.7 497.8 L 198.75 498.3 L 202.8 497.8 L 205.85 496.25 L 208.4 494.25 L 210.45 491.2 L 208.4 476.95 L 206.4 471.4 L 204.35 468.35 L 204.35 465.8 L 200.8 457.65 L 199.8 452.6 L 199.8 450.05 L 200.8 447.5 L 202.3 447 L 203.85 447 L 205.85 448 L 210.45 451.05 L 214.9 458.2 L 226.1 470.35 L 230.65 477.45 L 233.2 478.5 L 235.75 480 L 239.8 483.55 L 246.4 492.7 L 253.5 501.35 L 258.1 504.9 L 260.6 506.4 L 263.15 507.45 L 263.65 506.95 L 264.7 507.95 L 265.2 508.95 L 266.7 509.95 L 267.7 511 L 268.75 511.5 L 270.25 512 L 271.8 512 L 278.4 511 L 278.9 508.95 L 279.8 507.45 L 280.85 506.4 L 282.35 505.9 L 285.9 505.9 L 289.45 506.4 L 301.65 490.7 L 303.7 485.6 L 305.2 483.55 L 306.2 481.05 L 308.25 465.8 L 308.25 460.2 L 306.75 451.55 L 306.75 448.55 L 307.25 446 L 308.25 442.95 L 306.75 437.35 L 304.7 395.8 L 305.7 387.2 L 305.2 374 L 306.75 370.4 L 308.75 367.35 L 310.3 365.85 L 312.8 364.35 L 316.4 363.8 L 324 363.8 L 327.55 364.35 L 335.65 361.8 L 344.3 358.75 L 351.3 354.15 L 354.35 350.6 L 356.4 346.05 L 357.9 338.45 L 354.35 322.2 L 353.85 314.05 L 349.8 304.9 L 349.3 303.4 L 348.8 299.85 L 348.25 298.3 L 347.75 297.3 L 346.25 297.3 L 343.8 297.8 L 341.75 296.3 L 334.65 294.85 L 319.4 296.3 L 314.35 296.3 L 312.3 295.25 L 309.75 294.35 L 307.75 292.8 L 305.7 290.8 L 306.2 278.1 L 305.7 264.4 L 308.75 259.8 L 310.8 258.3 L 313.85 257.3 L 315.85 255.75 L 318.4 254.75 L 328.05 249.65 L 330.6 247.65 L 332.1 246.1 L 332.1 243.55 L 331.6 241.55 L 329.6 238.5"></path>
                  <path d="M 338.7 395.3 L 334.65 394.8 L 338.7 400.9 L 350.3 416.15 L 351.8 419.7 L 356.4 423.75 L 358.4 428.7 L 358.95 440.4 L 352.85 449.55 L 344.3 456.15 L 334.15 461.75 L 324 465.8 L 324 468.35 L 328.55 470.35 L 331.1 470.35 L 332.65 469.85 L 333.65 469.35 L 333.15 470.85 L 333.15 472.4 L 334.15 474.95 L 336.2 477.45 L 338.2 479 L 347.25 484.05 L 349.3 485.6 L 356.4 487.65 L 378.25 495.75 L 393.95 496.25 L 396.5 495.75 L 399.05 494.75 L 402.1 495.25 L 405.65 495.25 L 411.25 493.2 L 421.8 486.6 L 422.3 484.6 L 422.3 483.05 L 421.8 482.05 L 423.35 479 L 423.35 476.95 L 422.8 474.45 L 421.8 471.9 L 418.75 466.8 L 418.25 463.75 L 418.75 460.2 L 418.25 458.2 L 417.25 456.15 L 410.2 448.55 L 408.2 443.95 L 397.55 434.3 L 362 408.5 L 354.85 405.45 L 345.85 398.85 L 338.7 395.3"></path>
                </g>
              </svg>
              <!-- 诺字书法笔画轮廓（内联路径数据） -->
              <svg ref="nuoSvg" class="nuo animated-svg" viewBox="0 0 94 110">
                <defs>
                  <linearGradient id="nuoGrad" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="430" y2="520">
                    <stop offset="0" class="nuo-stop-a" />
                    <stop offset="1" class="nuo-stop-b" />
                  </linearGradient>
                </defs>
                <g transform="scale(0.171,0.171) translate(63,63)">
                  <path d="M 331.05 4.45 L 326.65 2.6 L 307.05 0 L 300 3 L 291.5 9.65 L 285.95 12.6 L 284.1 12.95 L 282.6 12.95 L 277.45 18.15 L 279.65 17.75 L 281.5 17.05 L 293.7 10.75 L 298.15 8.9 L 302.6 8.15 L 304.8 8.15 L 309.6 9.25 L 312.2 10.4 L 313.7 15.95 L 314.45 21.85 L 313.3 34.35 L 311.45 40.65 L 307.05 49.5 L 305.2 52.1 L 300.75 56.9 L 298.15 67.25 L 292.25 81.7 L 284.45 94.55 L 272.65 110.1 L 260.8 123.8 L 260.05 128.2 L 258.6 132.3 L 256.35 135.6 L 253.75 138.6 L 240.1 149.6 L 248.95 145.15 L 257.45 140.05 L 265.6 134.15 L 273.35 127.5 L 287.45 113.05 L 300 96.4 L 316.3 68.75 L 329.6 38.8 L 336.6 18.15 L 337 14.8 L 336.6 11.85 L 335.9 9.65 L 334.75 7.4 L 331.05 4.45"></path>
                  <path d="M 94.7 11.1 L 89.15 10.4 L 87.3 10.75 L 82.15 10.75 L 74.75 10 L 71.4 10 L 69.95 10.4 L 68.45 11.1 L 66.95 12.25 L 65.85 13.7 L 64.4 18.15 L 66.95 18.9 L 68.45 20.75 L 68.8 19.6 L 68.8 15.2 L 69.2 14.45 L 69.95 13.7 L 72.15 12.25 L 73.25 12.25 L 74.35 11.85 L 77.7 12.95 L 79.55 14.45 L 82.9 17.75 L 85.1 20.75 L 91.4 25.1 L 96.2 30.3 L 99.5 35.45 L 100.65 38.05 L 102.1 46.55 L 102.1 52.45 L 99.15 64.3 L 94.35 76.15 L 84 97.9 L 81.4 107.15 L 87.7 97.9 L 94.7 93.1 L 100.65 87.15 L 109.15 71.35 L 112.1 62.45 L 118.75 34.7 L 114.3 25.1 L 111.35 21.1 L 104.35 14.8 L 99.9 12.6 L 94.7 11.1"></path>
                  <path d="M 254.9 41 L 250.45 44.7 L 245.25 46.9 L 239.7 48.4 L 233.8 48.4 L 224.9 46.55 L 219.75 43.95 L 215.3 39.9 L 210.85 39.15 L 204.2 38.8 L 200.85 39.5 L 197.9 41 L 196.8 41.75 L 195.35 44.7 L 194.95 46.55 L 197.15 49.15 L 201.6 59.85 L 206.8 79.1 L 208.25 82.45 L 210.1 85.3 L 212.35 87.9 L 215.3 90.1 L 218.25 91.6 L 222.35 92.7 L 227.15 92.7 L 228.25 81.3 L 230.85 80.2 L 233.4 78.35 L 239.35 72.05 L 244.15 63.2 L 253.05 44.35 L 256.75 38.8 L 254.9 41"></path>
                  <path d="M 271.9 164.75 L 265.95 165.5 L 258.2 168.85 L 256.35 167 L 256.35 165.9 L 256.75 165.15 L 254.15 166.6 L 244.15 169.6 L 241.95 170.7 L 239.7 172.55 L 237.5 175.5 L 237.5 174.75 L 236.4 174.75 L 230.1 175.15 L 227.9 174.4 L 226.75 173.65 L 224.9 171.8 L 224.55 170.3 L 214.2 185.5 L 213.45 188.05 L 213.45 190.3 L 213.8 192.5 L 219.35 202.5 L 221.95 204.35 L 223.45 205 L 225.65 205 L 226.75 204.7 L 229.35 203.6 L 234.15 200.65 L 236.75 199.9 L 240.1 199.9 L 244.15 203.25 L 245.65 205 L 247.5 208.35 L 247.85 210.2 L 247.85 213.5 L 244.5 219.8 L 228.25 237.2 L 222.7 245.35 L 220.5 252 L 220.1 254.2 L 220.5 256.8 L 220.5 259 L 226.75 259.4 L 236.75 256.8 L 245.25 252.75 L 267.1 261.6 L 269.65 266.7 L 273.75 278.2 L 274.85 284.85 L 229 306.65 L 182 326.2 L 181.65 328.8 L 180.9 331 L 179.8 332.1 L 178.3 332.5 L 176.45 332.5 L 171.65 331.35 L 153.9 346.55 L 139.45 360.95 L 143.55 357.25 L 152.4 350.95 L 166.45 343.2 L 206.05 324.05 L 215.3 318.5 L 222.7 315.9 Q 234 310 245.25 304.05 L 256.35 300 L 263.75 298.9 L 271.15 300 L 274.85 301.5 L 270.8 318.1 L 268.2 326.2 L 261.55 341.7 L 248.95 364.3 L 229.7 392.3 L 210.1 418.95 L 207.55 420.45 L 189.4 436.7 L 184.25 440.4 L 178.3 443 L 171.65 443.35 L 155.75 437.8 L 148.7 433.4 L 142.45 427.85 L 137.25 421.15 L 132.8 414.15 L 129.5 406.4 L 125.05 389.35 L 122.85 392.7 L 121.35 396.75 L 120.6 405.65 L 121.35 424.15 L 121.7 427.1 L 125.05 434.85 L 132.05 443.75 L 136.5 447.75 L 150.95 457.7 L 151.7 459.2 L 153.55 461.8 L 154.65 462.55 L 157.6 464 L 160.95 464.75 L 168.7 465.5 L 176.85 465.5 L 188.3 457.35 L 204.95 442.65 L 231.95 412.65 L 241.95 400.1 L 261.9 377.6 L 263 383.15 L 267.8 399.7 L 268.95 405.25 L 269.3 413.4 L 268.2 418.95 L 267.1 421.55 L 254.5 461.05 L 252.65 475.1 L 252.65 478.8 L 254.15 489.15 L 257.85 498.8 L 261.9 505.05 L 264.5 507.95 L 273 509.8 L 279.65 510.15 L 281.15 509.8 L 282.6 509.05 L 283.75 508.3 L 284.85 507.3 L 285.95 505.8 L 286.3 503.95 L 304.45 510.15 L 315.15 512 L 317.75 512 L 322.95 511.3 L 330.7 509.05 L 352.25 506.55 L 357.05 505.05 L 364.45 501.75 L 366.65 500.25 L 362.95 494.7 L 361.5 491.75 L 357.4 486.55 L 356.3 485.85 L 354.8 485.1 L 351.5 484.35 L 349.2 484.35 L 347 484.7 L 352.6 479.15 L 362.6 467.35 L 366.65 460.3 L 367.75 461.4 L 372.2 457.35 L 392.9 444.1 L 399.2 438.2 L 401.45 435.25 L 403.3 431.9 L 404.4 426 L 404.4 424.15 L 404 421.9 L 401.45 414.9 L 397 410.1 L 387.75 403.05 L 377.75 399 L 367.4 397.5 L 361.85 397.5 L 339.6 401.2 L 317.4 407.5 L 315.55 408.25 L 313.7 409.7 L 304.8 419.7 L 300.35 423.4 L 298.5 424.5 L 296.65 424.85 L 292.6 424.85 L 290.4 424.15 L 290 422.65 L 290 418.95 L 290.4 417.5 L 291.15 416 L 292.25 414.9 L 293.7 414.15 L 295.55 413.8 L 295.2 410.1 L 293.7 403.4 L 292.25 400.45 L 288.55 395.3 L 284.1 390.85 L 278.9 386.8 L 261.9 376.5 L 263 373.15 L 268.2 362.8 L 277.8 349.5 L 286.7 334.7 L 289.65 326.95 L 291.5 318.5 L 290 306.65 L 290.4 302.95 L 291.85 297.4 L 294.8 292.25 L 300.75 286.7 L 308.5 282.6 L 314.8 280.4 L 353.7 270.8 L 364.05 265.6 L 365.9 270.05 L 367.05 274.5 L 367.05 278.2 L 366.3 281.85 L 365.2 285.2 L 361.5 291.5 L 358.9 294.45 L 344.4 308.5 L 341.8 311.45 L 339.6 314.8 L 338.1 318.5 L 338.85 318.5 L 339.95 318.85 L 343.3 322.2 L 347.7 322.95 L 352.25 322.95 L 356.65 322.2 L 365.2 319.6 L 372.6 315.55 L 375.55 313.3 L 392.55 302.6 L 403.65 292.95 L 416.95 278.55 L 416.6 277.45 L 416.6 275.6 L 417.7 274.5 L 418.45 274.1 L 418.8 274.1 L 419.55 274.5 L 420.3 271.15 L 420.3 268.95 L 419.9 268.2 L 417.7 265.95 L 414 264.55 L 412.15 263.45 L 410.3 261.6 L 414.35 252.75 L 397 249.05 L 388.85 247.9 L 373.3 248.65 L 365.55 250.5 L 357.8 253.45 L 349.55 257.9 L 347.7 260.5 L 346.25 261.25 L 344.75 262.35 L 334.05 265.95 L 331.05 267.45 L 329.2 269.3 L 328.85 270.8 L 328.85 271.9 L 326.65 269.65 L 326.25 268.2 L 325.15 268.2 L 323.7 268.55 L 312.95 274.85 L 306.65 277.45 L 302.2 278.2 L 300 277.8 L 297.8 277.05 L 295.55 275.95 L 295.95 274.85 L 295.95 273.75 L 295.55 271.9 L 295.55 270.05 L 295.95 268.95 L 296.65 268.2 L 294.1 262.35 L 292.25 259.75 L 290 257.55 L 273.75 245.35 L 268.95 240.9 L 266.7 238.3 L 263 232.75 L 261.9 229.4 L 263.4 226.45 L 265.25 223.9 L 265.95 222.4 L 266.35 221.3 L 266.35 220.2 L 265.6 217.95 L 265.6 216.85 L 265.95 216.1 L 266.7 215.35 L 268.2 214.25 L 269.65 212.8 L 270.8 212.8 L 273.35 215.35 L 281.5 204 L 285.95 195.1 L 287.8 189.9 L 290.4 179.2 L 285.6 169.95 L 282.25 167 L 277.45 165.5 L 271.9 164.75 M 312.2 426.7 L 316.65 424.85 L 319.25 424.15 L 321.85 423.75 L 326.65 424.5 L 330.35 427.85 L 324.4 461.8 L 319.6 478.05 L 317.75 481.75 L 313.3 488.4 L 311.1 491 L 286.3 495.1 L 285.6 475.85 L 287.45 461.05 L 290 451.8 L 294.45 443.35 L 300 435.6 L 303.7 432.25 L 312.2 426.7"></path>
                  <path d="M 78.45 196.6 L 71.05 198.45 L 68.45 197.3 L 60.3 195.1 L 41.45 194.35 L 28.5 195.85 L 26.65 194.35 L 25.9 193.6 L 25.9 192.15 L 23.35 192.5 L 21.1 192.5 L 17.4 191.75 L 5.55 182.9 L 4.1 182.15 L 2.6 182.15 L 0 182.9 L 18.15 198.45 L 49.6 208.7 L 66.25 212.8 L 76.95 213.15 L 82.15 212.4 L 84.75 211.65 L 89.55 209.45 L 96.2 204.7 L 100.65 199.9 L 97.3 197.7 L 94 196.6 L 90.3 195.85 L 86.2 195.85 L 78.45 196.6"></path>
                  <path d="M 46.25 238.3 L 45.15 240.9 L 46.25 242.35 L 45.15 244.95 L 51.05 263.45 L 54.05 275.95 L 54.4 282.6 L 52.9 292.95 L 51.45 296.3 L 51.05 303.7 L 51.45 310.75 L 53.3 324.4 L 61.8 358 L 63.25 371.3 L 62.55 381.3 L 61.8 385 L 59.6 391.95 L 56.25 399 L 51.45 406 L 51.05 409.35 L 42.55 431.9 L 41.1 474.35 L 47.35 478.8 L 55.5 482.15 L 69.95 485.45 L 74.75 485.85 L 74.35 483.6 L 74.35 482.15 L 75.1 480.65 L 76.2 479.55 L 77.35 478.8 L 81.4 476.95 L 98.05 421.55 L 126.15 305.55 L 132.8 266.7 L 134.65 240.9 L 134.3 215.35 L 126.9 248.65 L 108.75 303.7 L 100.65 325.5 L 74.75 389.35 L 72.15 387.9 L 73.65 382.8 L 74 372.8 L 72.9 362.8 L 63.65 332.85 L 61.05 318.85 L 61.8 309.25 L 64.75 304.45 L 67.35 294.8 L 67.7 290 L 67.35 285.55 L 65.1 276.7 L 61.45 268.2 L 49.95 247.2 L 46.25 238.3"></path>
                </g>
              </svg>
            </span>
          </h1>
          <p class="hero-welcome fade-in-up" style="animation-delay: 0.4s">
            <span class="welcome-mark" aria-hidden="true"></span>
            <span class="welcome-text">Welcome to <span class="welcome-accent">YN’s website</span><span class="welcome-tilde">~</span></span>
          </p>
          <MobileGlassLink v-if="isMobile" class="hero-link" to="/about">关于我 <ArrowRight :size="17" /></MobileGlassLink>
        </div>

        <div class="hero-visual">
          <div class="avatar-wrapper" @dragstart.prevent>
            <canvas ref="waveCanvas" class="wave-canvas"></canvas>
            <div class="avatar" ref="avatarElement" :class="{ 'is-glass-blurred': glassBlurred }">
              <img :src="pictures.avatar" alt="个人头像" fetchpriority="high" draggable="false" />
              <!-- 头像玻璃遮罩：仅由「吸附入座」状态转换驱动——左缘吸附覆上，右缘吸附溶解 -->
              <span class="avatar-glass" aria-hidden="true"></span>
            </div>
            <!-- 音量摆锤：珠串式胶囊嵌在头像圆内，两条线固定锚在圆框上下，左右拖动调音量，拖入两端磁吸底座关闭 -->
            <div ref="swingHost" class="swing-volume" :class="{ 'is-dragging': swingDragging, 'is-off': !isPlaying }">
              <svg class="swing-lines" viewBox="-320 -320 640 640" aria-hidden="true">
                <defs>
                  <radialGradient id="dockAuraLight" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="rgba(var(--accent-rgb), 0.55)" />
                    <stop offset="55%" stop-color="rgba(120, 235, 255, 0.22)" />
                    <stop offset="100%" stop-color="rgba(190, 245, 255, 0)" />
                  </radialGradient>
                  <radialGradient id="dockAuraDark" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="rgba(var(--accent-rgb), 0.55)" />
                    <stop offset="55%" stop-color="rgba(70, 144, 230, 0.24)" />
                    <stop offset="100%" stop-color="rgba(210, 235, 255, 0)" />
                  </radialGradient>
                  <linearGradient id="dockClawLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#ffffff" />
                    <stop offset="0.45" stop-color="rgba(var(--accent-rgb), 0.95)" />
                    <stop offset="1" stop-color="rgba(140, 240, 255, 0.95)" />
                  </linearGradient>
                  <linearGradient id="dockClawDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#ffffff" />
                    <stop offset="0.45" stop-color="rgba(var(--accent-rgb), 0.95)" />
                    <stop offset="1" stop-color="rgba(210, 235, 255, 0.95)" />
                  </linearGradient>
                </defs>
                <!-- 磁吸星环底座：软光环 + 双层引力轨道 + 上下抱合磁爪 + 环绕粒子 + 入座脉冲。
                     未入座时磁爪张开呼吸，胶囊靠近时整体点亮，入座瞬间磁爪合拢并释放一圈脉冲 -->
                <g ref="dockLRef" class="swing-dock" data-side="l">
                  <g class="swing-dock-inner">
                    <ellipse class="swing-dock-aura" cx="0" cy="0" rx="23" ry="44" />
                    <path class="swing-dock-field" d="M -17 -20 A 17 17 0 0 1 17 -20 L 17 20 A 17 17 0 0 1 -17 20 Z" />
                    <path class="swing-dock-bed" d="M -14 -20 A 14 14 0 0 1 14 -20 L 14 20 A 14 14 0 0 1 -14 20 Z" />
                    <g class="swing-dock-claw swing-dock-claw--top">
                      <path d="M -14 -20 A 14.6 14.6 0 0 1 14 -20" />
                      <circle cx="-14" cy="-20" r="1.7" />
                      <circle cx="14" cy="-20" r="1.7" />
                    </g>
                    <g class="swing-dock-claw swing-dock-claw--bottom">
                      <path d="M -14 20 A 14.6 14.6 0 0 0 14 20" />
                      <circle cx="-14" cy="20" r="1.7" />
                      <circle cx="14" cy="20" r="1.7" />
                    </g>
                    <g class="swing-dock-orbit">
                      <circle cx="0" cy="-35" r="1.4" />
                      <circle cx="0" cy="35" r="1.4" />
                    </g>
                    <path class="swing-dock-burst" d="M -15 -20 A 15 15 0 0 1 15 -20 L 15 20 A 15 15 0 0 1 -15 20 Z" />
                  </g>
                </g>
                <g ref="dockRRef" class="swing-dock" data-side="r">
                  <g class="swing-dock-inner">
                    <ellipse class="swing-dock-aura" cx="0" cy="0" rx="23" ry="44" />
                    <path class="swing-dock-field" d="M -17 -20 A 17 17 0 0 1 17 -20 L 17 20 A 17 17 0 0 1 -17 20 Z" />
                    <path class="swing-dock-bed" d="M -14 -20 A 14 14 0 0 1 14 -20 L 14 20 A 14 14 0 0 1 -14 20 Z" />
                    <g class="swing-dock-claw swing-dock-claw--top">
                      <path d="M -14 -20 A 14.6 14.6 0 0 1 14 -20" />
                      <circle cx="-14" cy="-20" r="1.7" />
                      <circle cx="14" cy="-20" r="1.7" />
                    </g>
                    <g class="swing-dock-claw swing-dock-claw--bottom">
                      <path d="M -14 20 A 14.6 14.6 0 0 0 14 20" />
                      <circle cx="-14" cy="20" r="1.7" />
                      <circle cx="14" cy="20" r="1.7" />
                    </g>
                    <g class="swing-dock-orbit">
                      <circle cx="0" cy="-35" r="1.4" />
                      <circle cx="0" cy="35" r="1.4" />
                    </g>
                    <path class="swing-dock-burst" d="M -15 -20 A 15 15 0 0 1 15 -20 L 15 20 A 15 15 0 0 1 -15 20 Z" />
                  </g>
                </g>
                <line ref="lineLRef" class="swing-line" x1="0" y1="0" x2="0" y2="0"></line>
                <line ref="lineRRef" class="swing-line" x1="0" y1="0" x2="0" y2="0"></line>
              </svg>
              <div
                ref="capsuleRef"
                class="swing-capsule"
                :class="{ 'is-latched': swingLatched !== 0 }"
                role="slider"
                aria-label="音乐摆锤：左右拖动调节音量，拖入两端胶囊仓关闭，拖回中间恢复播放"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="volumePct"
                @pointerdown="onCapsulePointerDown"
                @pointermove="onCapsulePointerMove"
                @pointerup="onCapsulePointerUp"
                @pointercancel="onCapsulePointerUp"
              >
                <!-- 玻璃药丸：::after 内芯液体随 --vol 升降，::before 气泡上浮，无播放/暂停图标 -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 碎裂层：玻璃底板保留给 About 翻面，只有正面碎片飞散 -->
      <div v-if="!isMobile" class="card-ghost" ref="ghostRef" aria-hidden="true"></div>
      <div v-if="!isMobile" class="shatter-layer" ref="shatterRef" aria-hidden="true"></div>
      </div>
    </div>
    <!-- 开场书法飞行层：余诺从大字起笔，边描边绘制边平移缩回卡片内的真实字位 -->
    <div v-if="!isMobile" class="calligraphy-overlay" ref="calliOverlayRef" aria-hidden="true"></div>
    <!-- 入场动画滚动守卫：透明全屏层，拦下滚轮/触摸/滚动键，动画彻底结束才移除 -->
    <div
      v-if="introGuard"
      class="intro-scroll-guard"
      aria-hidden="true"
      @wheel.prevent
      @touchmove.prevent
      @contextmenu.prevent
    ></div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
import MobileGlassLink from './MobileGlassLink.vue'
import { useMobileGlass } from '@/composables/useMobileGlass'
import { ArrowRight } from 'lucide-vue-next'
import { pictures, musicSource } from '@/utils/siteMedia'
import { buildShards, separation, shardOpacity, smoothstep } from '@/utils/heroShatter'

import { mobileQuery } from '@/composables/useDevice'

const isMobile = mobileQuery.matches
const glass = isMobile ? useMobileGlass() : null
const heroOptics = {
  live: true, tint: .22, blur: 4,
  optics: {
    bendDepth: 1, bendCurve: 8,
    dark: { tint: .48, borderColor: '#ddd6fe', borderAlpha: .44 }
  }
}
const waveCanvas = ref(null)
const avatarElement = ref(null)
const yuSvg = ref(null)
const nuoSvg = ref(null)
const heroRef = ref(null)
const calliOverlayRef = ref(null)
const introGuard = ref(false) // 入场动画期间显示透明滚动守卫
const isPlaying = ref(false)

// ---------- 余诺书法描边动画 ----------
// 书法笔画轮廓（内联路径数据，笔画轮廓闭合环）：两个字同时开始绘制；
// 前 70% 进度描边勾勒轮廓，后 30% 进度 fill-opacity 由透明渐显为实心（填充）。
// 入场后字形留在碎片上，跟随正面一起离开和复原。
const DRAW_DURATION = 2000
const FILL_START = 0.7 // 进度前 70% 描边、后 30% 填充实心
const SMOOTH_TAU = 0.5
let strokePaths = [] // [{ el, len }]
let drawStartT = 0
let drawRafId = 0
let displayP = 0
let paintedDisplayP = -1
let lastFrameT = 0
let introDuration = DRAW_DURATION // 开场绘制时长：有飞入时对齐飞入时长
let flight = null // 开场书法轨迹飞行状态（见 startCalligraphyFlight）

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

function initCalligraphyStrokes() {
  const paths = [
    ...(yuSvg.value?.querySelectorAll('path') || []),
    ...(nuoSvg.value?.querySelectorAll('path') || []),
  ]
  strokePaths = paths.map(el => ({ el, len: el.getTotalLength() }))
  for (const { el, len } of strokePaths) {
    el.style.strokeDasharray = `${len}`
    el.style.strokeDashoffset = `${len}`
  }
}

function updateCalligraphy() {
  // 有飞入时起笔由 startCalligraphyFlight 与碎片飞入同帧对齐；
  // 无转场路径遮罩从不出现，mounted 后即起笔
  if (drawStartT === 0 && !flight && !document.querySelector('.cluster-intro')) {
    introDuration = DRAW_DURATION
    drawStartT = performance.now()
  }
  const target =
    drawStartT === 0
      ? 0
      : easeOutCubic(clamp01((performance.now() - drawStartT) / introDuration))

  // 平滑开场书法描边，滚动时字形随碎片一起离开。
  const now = performance.now()
  const dt = Math.min(Math.max((now - lastFrameT) / 1000, 0), 0.05)
  lastFrameT = now
  displayP += (target - displayP) * (1 - Math.exp(-dt / SMOOTH_TAU))
  if (!motion.matches) displayP = 1
  else if (Math.abs(target - displayP) < 0.0005) displayP = target

  // 覆盖层归位时原字和碎片仍按同一时钟交接。只跳过没有变化的进度。
  if (paintedDisplayP === displayP) {
    if (srcFades.some(fade => !fade.done)) queueShardSync()
    return
  }
  paintedDisplayP = displayP

  // 两段式：先描边勾轮廓，后填充渐显实心（fill-opacity）
  const drawP = clamp01(displayP / FILL_START)
  const fillP = clamp01((displayP - FILL_START) / (1 - FILL_START))
  for (const { el, len } of strokePaths) {
    el.style.strokeDashoffset = `${len * (1 - drawP)}`
    el.style.fillOpacity = `${fillP}`
  }
  queueShardSync()
}

function calligraphyLoop() {
  drawRafId = 0
  updateCalligraphy()
  if (!scrollFlight) updateCalligraphyFlight(performance.now())
  if (displayP < 1 || (flight && !scrollFlight)) drawRafId = requestAnimationFrame(calligraphyLoop)
}
// ---------- 书法描边动画结束 ----------

// ---------- 卡片碎裂（滚动驱动，可逆） ----------
// 由 DesktopStory 的同一条时间轴驱动；开场飞入仍独立运行。
// 视觉始终由「底板 + 碎片克隆」呈现（真实卡片只保留布局与交互命中），
// p=0      碎片严丝合缝拼成完整卡片（唯一基础外观，无单独合体样式）
// p>0      碎片沿裂缝分离、旋转，p≥fadeStart 起淡出；
//          p=1 时只剩玻璃底板
const cardRef = ref(null)
const slotRef = ref(null)
const ghostRef = ref(null)
const shatterRef = ref(null)

let shatterRafId = 0
let shatterP = 0
let shatterClockT = 0 // Hero 挂载时刻：克隆体里的持续 CSS 动画按此对齐相位
let shatterGeos = []
let shardEls = []
let syncedStrokes = []
let syncedDisplayP = -1
let swingDirty = true
let edgeOpacity = ''
let srcFades = [] // 真实卡片里的入场元素（克隆体逐帧同步其动画进度）
let flyDirs = []
let shatterRect = { left: 0, top: 0, w: 0, h: 0 }
let cardObserver = null
let rebuildTimer = 0
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')

const SVG_NS = 'http://www.w3.org/2000/svg'
const svgEl = (tag, attrs) => {
  const el = document.createElementNS(SVG_NS, tag)
  for (const k in attrs) el.setAttribute(k, attrs[k])
  return el
}

// 渐变引用均在样式表中，指向原卡片的定义。克隆只需避免 id 重名。
function dedupeIds(root, i) {
  root.querySelectorAll('[id]').forEach((el) => {
    el.id = `${el.id}-s${i}`
  })
}

// 用小数像素测量卡片相对槽位的位置与尺寸：offset* 取整会带来亚像素错位
function measureCardRect() {
  const card = cardRef.value
  const slot = slotRef.value
  if (!card || !slot) return null
  const c = card.getBoundingClientRect()
  const s = slot.getBoundingClientRect()
  if (!c.width || !c.height) return null
  return { left: c.left - s.left, top: c.top - s.top, w: c.width, h: c.height, x: c.left }
}

function buildShatter(measured) {
  const card = cardRef.value
  const slot = slotRef.value
  const layer = shatterRef.value
  const ghost = ghostRef.value
  if (!motion.matches || !card || !slot || !layer || !ghost) return
  const m = measured ?? measureCardRect()
  if (!m) return
  const { left, top, w, h } = m
  // 裁切与声波共用卡片坐标。仅排除横向完全分离的碎片，给模糊和亚像素留足余量。
  const wave = waveCanvas.value?.getBoundingClientRect()
  const canCullWave = wave?.width && Math.abs(w - card.offsetWidth) <= 1
  shatterRect = m
  for (const el of [ghost, layer]) {
    el.style.left = `${left}px`
    el.style.top = `${top}px`
    el.style.width = `${w}px`
    el.style.height = `${h}px`
  }

  // ---- 碎片：每块 = 卡片克隆 + clip-path ----
  layer.textContent = ''
  syncedStrokes = []
  syncedDisplayP = -1
  swingDirty = true
  edgeOpacity = ''
  shatterGeos = buildShards(w, h)
  // 每块碎片从卡片中心向外飞入的方向（开场碎片拼合用）
  flyDirs = shatterGeos.map((g) => {
    let x = g.cx - w / 2
    let y = g.cy - h / 2
    const len = Math.hypot(x, y)
    if (len > 1e-3) return { x: x / len, y: y / len }
    const dl = Math.hypot(g.dx, g.dy) || 1
    return { x: g.dx / dl, y: g.dy / dl }
  })
  const elapsed = Math.max(0, (performance.now() - shatterClockT) / 1000)
  const delay = `-${elapsed.toFixed(3)}s`
  layer.style.setProperty('--spin-delay', delay)
  srcFades = Array.from(card.querySelectorAll('.fade-in-up'), el => ({ el }))
  shardEls = shatterGeos.map((g, i) => {
    const wrap = document.createElement('div')
    wrap.className = 'shard'
    wrap.style.transformOrigin = `${g.cx.toFixed(1)}px ${g.cy.toFixed(1)}px`
    const clone = card.cloneNode(true)
    clone.classList.add('is-shard')
    // 克隆体复制了真实卡片的内联 visibility / opacity（重建时卡片已淡隐），清掉让克隆体正常显示
    clone.style.removeProperty('visibility')
    clone.style.removeProperty('opacity')
    clone.style.clipPath = g.clip
    clone.style.webkitClipPath = g.clip
    clone.style.width = `${w}px`
    clone.style.height = `${h}px`
    dedupeIds(clone, i)
    // 持续型 CSS 动画（流光/波浪号/底座呼吸与轨道/气泡）用负延迟对齐原卡片相位，重建也不跳相
    clone
      .querySelectorAll('.welcome-text, .welcome-tilde, .swing-dock-aura, .swing-dock-field, .swing-dock-orbit')
      .forEach((el) => {
        el.style.animationDelay = delay
      })
    const cap = clone.querySelector('.swing-capsule')
    cap?.style.setProperty('--bubble-delay', delay)
    wrap.appendChild(clone)
    // 断面高光：只描裂缝边（不含卡片外缘），跟着碎片一起动
    const edges = svgEl('svg', {
      class: 'shard-edges',
      viewBox: `0 0 ${w} ${h}`,
      width: w,
      height: h,
    })
    edges.appendChild(svgEl('path', { class: 'edge-glow', d: g.crack }))
    edges.appendChild(svgEl('path', { class: 'edge-line', d: g.crack }))
    wrap.appendChild(edges)
    layer.appendChild(wrap)
    const canvas = clone.querySelector('canvas')
    return {
      wrap,
      edges,
      canvas,
      skipWave: canCullWave && (m.x + g.maxX < wave.left - 36 || m.x + g.minX > wave.right + 36),
      host: clone.querySelector('.swing-volume'),
      cap,
      lines: clone.querySelectorAll('.swing-line'),
      docks: clone.querySelectorAll('.swing-dock'),
      avatar: clone.querySelector('.avatar'),
      svgs: clone.querySelectorAll('.animated-svg'),
      paths: clone.querySelectorAll('.animated-svg path'),
      fades: clone.querySelectorAll('.fade-in-up'),
      drawn: false,
    }
  })
  // 视觉统一由碎片层（合并态即完整卡片）呈现：真实卡片仅保留布局与交互命中，不再参与绘制
  card.style.opacity = '0'

  if (scrollFlight) {
    applyFlyIn(scrollFlight.q)
  } else if (flyActive) {
    // 飞入期间重建（如滚动条显隐导致尺寸变化）：立刻套用当前飞入帧，避免新克隆体闪一帧完整卡片
    applyFlyIn(clamp01((performance.now() - flyStartT) / (FLY_DURATION * 1000)))
  } else {
    applyShatter(shatterP)
  }
  queueShardSync()
  if (isPlaying.value) syncWaveCanvas()
}

// 碎片开始显示前对齐几何：滚动锁切换会改变滚动条宽度，卡片宽度不变但水平位置会移
function syncShatterRect() {
  const m = measureCardRect()
  if (!m) return
  if (
    !shatterGeos.length ||
    Math.abs(m.w - shatterRect.w) > 0.01 ||
    Math.abs(m.h - shatterRect.h) > 0.01
  ) {
    buildShatter(m)
    return
  }
  if (Math.abs(m.left - shatterRect.left) > 0.01 || Math.abs(m.top - shatterRect.top) > 0.01) {
    shatterRect = m
    for (const el of [ghostRef.value, shatterRef.value]) {
      if (!el) continue
      el.style.left = `${m.left}px`
      el.style.top = `${m.top}px`
    }
  }
}

function scheduleRebuild() {
  clearTimeout(rebuildTimer)
  // 只做几何对齐：位置变化平移层，尺寸变化才重建（避免飞入期间无谓重建）
  rebuildTimer = window.setTimeout(() => {
    rebuildTimer = 0
    syncShatterRect()
  }, 120)
}

// 声波独立贴回碎片，播放时无需反复测量入场样式、复制所有 SVG 属性。
function syncWaveCanvas() {
  const srcCanvas = waveCanvas.value
  if (!srcCanvas || !motion.matches || shatterP === 1) return
  for (const s of shardEls) {
    // 尺寸变化防抖期间仍同步全部画布，直至裁切范围重新确定。
    const draw = isPlaying.value && (!s.skipWave || rebuildTimer !== 0)
    if (!draw && !s.drawn) continue
    const ctx = s.ctx ??= s.canvas?.getContext('2d')
    if (!ctx) continue
    ctx.clearRect(0, 0, srcCanvas.width, srcCanvas.height)
    if (draw) ctx.drawImage(srcCanvas, 0, 0)
    s.drawn = draw
  }
}

// 所有碎片使用同一份书法数据。每笔只读取一次，描边、偏移、填充各自按需同步。
function syncShardStrokes() {
  if (syncedDisplayP === displayP) return
  syncedDisplayP = displayP
  for (let i = 0; i < strokePaths.length; i++) {
    const style = strokePaths[i].el.style
    const dash = style.strokeDasharray
    const offset = style.strokeDashoffset
    const fill = style.fillOpacity
    const prev = syncedStrokes[i] ??= {}
    if (prev.dash === dash && prev.offset === offset && prev.fill === fill) continue
    for (const shard of shardEls) {
      const path = shard.paths[i]
      if (!path) continue
      if (prev.dash !== dash) path.style.strokeDasharray = dash
      if (prev.offset !== offset) path.style.strokeDashoffset = offset
      if (prev.fill !== fill) path.style.fillOpacity = fill
    }
    prev.dash = dash
    prev.offset = offset
    prev.fill = fill
  }
}

function syncShardContent() {
  if (!shardEls.length) return
  // 先读完两个入场动画，再把本帧变化的值写入所有碎片。
  for (const fade of srcFades) {
    if (fade.done) continue
    const cs = getComputedStyle(fade.el)
    fade.opacity = cs.opacity
    fade.transform = cs.transform
    // 只有首次进入视口才会启动，forwards 结束后保持末帧。重建时重新采样。
    if (fade.opacity === '1' && fade.el.classList.contains('is-visible')) {
      fade.done = fade.el.getAnimations?.().every(a => a.effect?.getComputedTiming().progress === 1)
    }
  }
  for (let i = 0; i < srcFades.length; i++) {
    const fade = srcFades[i]
    if (fade.opacity !== fade.prevOpacity) {
      for (const s of shardEls) s.fades[i].style.opacity = fade.opacity
      fade.prevOpacity = fade.opacity
    }
    if (fade.transform !== fade.prevTransform) {
      for (const s of shardEls) s.fades[i].style.transform = fade.transform
      fade.prevTransform = fade.transform
    }
  }
  if (swingDirty) {
    syncShardSwing()
    swingDirty = false
  }
  syncShardStrokes()
}

const lineAttrs = ['x1', 'y1', 'x2', 'y2']
function syncSwingSide(i, line, dock) {
  // 碎片全部从同一卡片克隆，且只在这里同步，比较第一份即可。
  const first = shardEls[0]
  for (const attr of lineAttrs) {
    const value = line.getAttribute(attr)
    if (first.lines[i].getAttribute(attr) !== value) {
      for (const s of shardEls) s.lines[i].setAttribute(attr, value)
    }
  }
  const seated = dock.classList.contains('is-seated')
  if (first.docks[i].classList.contains('is-seated') !== seated) {
    for (const s of shardEls) s.docks[i].classList.toggle('is-seated', seated)
  }
  const opacity = dock.style.opacity
  if (first.docks[i].style.opacity !== opacity) {
    for (const s of shardEls) s.docks[i].style.opacity = opacity
  }
}

function syncShardSwing() {
  const first = shardEls[0]
  const host = swingHost.value.className
  const avatar = avatarElement.value.className
  const cap = capsuleRef.value
  const transform = cap.style.transform
  const volume = cap.style.getPropertyValue('--vol')
  if (first.host.className !== host) {
    for (const s of shardEls) s.host.className = host
  }
  if (first.avatar.className !== avatar) {
    for (const s of shardEls) s.avatar.className = avatar
  }
  if (first.cap.className !== cap.className) {
    for (const s of shardEls) s.cap.className = cap.className
  }
  if (first.cap.style.transform !== transform) {
    for (const s of shardEls) s.cap.style.transform = transform
  }
  if (first.cap.style.getPropertyValue('--vol') !== volume) {
    for (const s of shardEls) s.cap.style.setProperty('--vol', volume)
  }
  syncSwingSide(0, lineLRef.value, dockLRef.value)
  syncSwingSide(1, lineRRef.value, dockRRef.value)
}

// 高光只属于裂缝 SVG，直接更新其透明度，避免继承变量触及整棵卡片克隆树。
function setEdgeOpacity(value) {
  const opacity = value.toFixed(3)
  if (opacity === edgeOpacity) return
  for (const shard of shardEls) shard.edges.style.opacity = opacity
  edgeOpacity = opacity
}

function applyShatter(p) {
  const layer = shatterRef.value
  if (!motion.matches || !layer) return

  const sep = separation(p)
  const op = shardOpacity(p)
  const show = op > 0 // p=1：碎片必须完全消失

  layer.style.visibility = show ? 'visible' : 'hidden'
  layer.style.contentVisibility = show ? '' : 'hidden'
  if (!show) return

  // 断面高光随裂缝张开渐显（p=0 时不画，避免完整卡片上凭空出现线条）
  setEdgeOpacity(smoothstep(clamp01(p / 0.12)))
  const drift = p * p
  shardEls.forEach((s, i) => {
    const geo = shatterGeos[i]
    // 先沿裂缝分开，再向外、向镜头飞出，底板始终留在原处。
    const x = geo.dx * (sep + 3.6 * drift)
    const y = geo.dy * (sep + 2.8 * drift)
    const z = (i % 2 ? 110 : 190) * drift
    s.wrap.style.transform = `perspective(1100px) translate3d(${x}px, ${y}px, ${z}px) rotate(${geo.rot * (sep + drift)}deg) rotateY(${Math.sign(x) * 38 * drift}deg) rotateX(${Math.sign(y) * -26 * drift}deg)`
    s.wrap.style.opacity = `${op}`
  })
}

// ---------- 入场滚动守卫：动画彻底结束前禁止滚动 ----------
// 透明全屏 fixed 层拦下滚轮/触摸（pointer-events auto），并拦截滚动键；
// 通过 hero-intro-start / hero-intro-done 通知 App 同步锁 body 滚动，覆盖 3D 转场与碎片飞入全程
let heroLockActive = false
const INTRO_SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'])

function onIntroScrollKeydown(e) {
  if (INTRO_SCROLL_KEYS.has(e.key)) e.preventDefault()
}

function beginHeroIntroLock() {
  if (heroLockActive) return
  heroLockActive = true
  introGuard.value = true
  window.addEventListener('keydown', onIntroScrollKeydown, { passive: false })
  window.dispatchEvent(new Event('hero-intro-start'))
}

function endHeroIntroLock() {
  if (!heroLockActive) return
  heroLockActive = false
  introGuard.value = false
  window.removeEventListener('keydown', onIntroScrollKeydown)
  window.dispatchEvent(new Event('hero-intro-done'))
}
// ---------- 入场滚动守卫结束 ----------

// ---------- 开场碎片飞入（与 3D 转场溶解同步） ----------
// 3s：碎片从飞入首帧起从四周汇合，书法也在同一帧起笔缓慢绘制，
// 归位完成与碎片合并结束同帧对齐
const FLY_DURATION = 3.0 // 秒
let flyActive = false
let flyStartT = 0

function applyFlyIn(q) {
  const layer = shatterRef.value
  const ghost = ghostRef.value
  if (!layer || !ghost || !shatterGeos.length) return
  layer.style.contentVisibility = ''
  layer.style.visibility = 'visible'
  ghost.style.visibility = 'visible'

  // 首次开场用长缓出；页脚回归只有约 0.9 秒，保留末段位移，避免提前静止。
  const sep = scrollFlight ? (1 - q) ** 1.65 : (1 - q) ** 3
  const diag = Math.hypot(window.innerWidth, window.innerHeight)
  const appears = smoothstep(clamp01(q / 0.22))
  const edge = smoothstep(clamp01((1 - q) / 0.45))
  ghost.style.opacity = smoothstep(clamp01((q - 0.35) / 0.65)).toFixed(3)
  setEdgeOpacity(edge)

  shardEls.forEach((s, i) => {
    const geo = shatterGeos[i]
    const dir = flyDirs[i] || { x: 0, y: 0 }
    const dist = diag * (0.55 + (i % 3) * 0.08) * sep
    const rotStart = geo.rot * 2.2 + (i % 2 === 0 ? 1 : -1) * (22 + i * 7)
    s.wrap.style.transform = `translate3d(${(dir.x * dist).toFixed(2)}px, ${(dir.y * dist).toFixed(2)}px, 0) rotate(${(rotStart * sep).toFixed(2)}deg)`
    s.wrap.style.opacity = appears.toFixed(3)
  })
  syncShardContent()
}

function startHeroFlyIn() {
  if (!motion.matches) return
  const card = cardRef.value
  const slot = slotRef.value
  if (!card || !slot) return
  syncShatterRect()
  if (!shardEls.length) return
  shatterP = 0
  flyActive = true
  queueShardSync()
  syncWavePlayback()
  flyStartT = performance.now()
  beginHeroIntroLock()
  applyFlyIn(0)
  // 首次开场：余诺同时起飞（回归流程等已画完时不再重播）
  if (drawStartT === 0) startCalligraphyFlight(flyStartT)
}

function finishHeroFlyIn() {
  flyActive = false
  setEdgeOpacity(0)
  const ghost = ghostRef.value
  if (ghost) ghost.style.opacity = ''
  applyShatter(0)
  // 与书法飞行同帧交接：有飞行时由它收尾并释放守卫，否则（回归流程）直接解锁
  if (flight) updateCalligraphyFlight(performance.now())
  else endHeroIntroLock()
}
// ---------- 开场碎片飞入结束 ----------

// ---------- 开场书法轨迹飞行（余诺以超大字号起笔，绘制与平移缩回同步完成） ----------
// 飞入期间真实卡片和碎片克隆都隐藏书法字，由全屏覆盖层代演：
// 诺在卡片上方偏左、余在卡片右下方（参考图位置）；与碎片出现同帧起笔，
// 起笔时字号很大，描边绘制（前 70%）与填充（后 30%）全程同时向真实字位平移并
// 缩回 1 倍大小，不再“先原地画完再归位”；完成时刻与碎片飞入结束同帧对齐
const FLIGHT_DRAW_SHARE = 0.7 // 飞入时长中用于描边的比例（其余为填充）
// 直接更新这几个 SVG 的可见性，避免在整张 Hero 容器上切类触发数百节点重算样式
function setFlightGlyphsHidden(hidden) {
  const visibility = hidden ? 'hidden' : ''
  for (const src of [yuSvg.value, nuoSvg.value]) {
    if (src) src.style.visibility = visibility
  }
  for (const shard of shardEls) {
    for (const svg of shard.svgs) svg.style.visibility = visibility
  }
}
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// 页脚回归：整体略微前倾，最后 6% 才收至静止，交界处速度连续，倒放沿同一路径。
function returnLetterProgress(t) {
  const brake = 0.06
  const tail = Math.max(0, t - (1 - brake))
  const glide = (t - tail * tail / (2 * brake)) / (1 - brake / 2)
  return glide + 0.3 * glide * (1 - glide)
}

function startCalligraphyFlight(t0) {
  const overlay = calliOverlayRef.value
  const yu = yuSvg.value
  const nuo = nuoSvg.value
  const slot = slotRef.value
  if (!overlay || !yu || !nuo || !slot) return

  const slotRect = slot.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const margin = 24
  overlay.textContent = ''
  // 起点：相对卡片几何摆位（诺在上方偏左、余在右下），字号放大到 2 倍以上，
  // 再夹在视口内，保证整个大字始终可见
  const specs = [
    { src: nuo, rx: 0.27, ry: -0.36, scale: 2.4, rot: -9 },
    { src: yu, rx: 0.82, ry: 0.82, scale: 2.8, rot: 8 },
  ]
  const items = []
  specs.forEach((spec, i) => {
    const rect = spec.src.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const clone = spec.src.cloneNode(true)
    dedupeIds(clone, `fly${i}`)
    clone.style.cssText = `position:absolute;left:0;top:0;width:${rect.width}px;height:${rect.height}px;transform-origin:center center;will-change:transform;`
    overlay.appendChild(clone)
    const sourcePaths = strokePaths.filter(p => p.el.ownerSVGElement === spec.src)
    const paths = [...clone.querySelectorAll('path')].map((el, index) => {
      const len = sourcePaths[index].len
      el.style.strokeDasharray = `${len}`
      el.style.strokeDashoffset = `${len}`
      el.style.fillOpacity = '0'
      return { el, len }
    })
    const w = rect.width
    const h = rect.height
    const halfW = (w * spec.scale) / 2
    const halfH = (h * spec.scale) / 2
    const sx = Math.min(Math.max(slotRect.left + slotRect.width * spec.rx, margin + halfW), Math.max(margin + halfW, vw - margin - halfW))
    const sy = Math.min(Math.max(slotRect.top + slotRect.height * spec.ry, margin + halfH), Math.max(margin + halfH, vh - margin - halfH))
    items.push({ el: clone, paths, w, h, sx, sy, ss: spec.scale, sr: spec.rot, src: spec.src, rect })
    clone.style.transform = `translate3d(${(sx - w / 2).toFixed(2)}px, ${(sy - h / 2).toFixed(2)}px, 0) scale(${spec.scale}) rotate(${spec.rot}deg)`
  })
  if (!items.length) return

  // 起笔与碎片出现同帧；描边占飞入前 70%，填充占后 30%，
  // 平移与缩放贯穿整段飞入（见 updateCalligraphyFlight）
  const totalMs = FLY_DURATION * 1000
  const drawMs = totalMs * FLIGHT_DRAW_SHARE
  if (!scrollFlight) {
    drawStartT = t0
    introDuration = drawMs
  }
  flight = {
    startT: t0,
    endT: t0 + totalMs,
    drawMs,
    items,
  }
  setFlightGlyphsHidden(true)
}

function updateCalligraphyFlight(now) {
  const fl = flight
  if (!fl) return

  const elapsed = Math.max(0, now - fl.startT)
  // 线性匀速推进：描边和填充过程均匀展开，肉眼能看清每一笔的走势
  const progress = clamp01(elapsed / fl.drawMs)
  const drawP = clamp01(progress / FILL_START)
  const fillP = clamp01((progress - FILL_START) / (1 - FILL_START))
  const totalMs = fl.endT - fl.startT
  // 首访仍用原来的慢起缓落；页脚回归只改变两个字的运动，不重设碎片或描边时间。
  const t = clamp01(elapsed / totalMs)
  const u = scrollFlight ? returnLetterProgress(t) : easeInOutCubic(t)

  // 先批量读取两个字的位置，再写入描边和变换，避免读写交错。
  // 回归期间首屏已经定型，视口改变由 replayIntro 重建，避免写完碎片再强制测量。
  const rects = u > 0 ? fl.items.map(it => scrollFlight ? it.rect : it.src.getBoundingClientRect()) : []
  for (const [i, it] of fl.items.entries()) {
    for (const p of it.paths) {
      p.el.style.strokeDashoffset = `${p.len * (1 - drawP)}`
      p.el.style.fillOpacity = `${fillP}`
    }
    let cx = it.sx
    let cy = it.sy
    if (u > 0) {
      // 首次入场时真实字位仍可能移动。
      const r = rects[i]
      const tx = r.left + r.width / 2
      const ty = r.top + r.height / 2
      cx += (tx - cx) * u
      cy += (ty - cy) * u
    }
    const sc = it.ss + (1 - it.ss) * u
    const rot = it.sr * (1 - u)
    it.el.style.transform = `translate3d(${(cx - it.w / 2).toFixed(2)}px, ${(cy - it.h / 2).toFixed(2)}px, 0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`
  }
  // 归位完成与碎片飞入结束同帧对齐：碎片循环先收尾时由 finishHeroFlyIn 回调本函数
  if (elapsed >= totalMs) {
    if (flyActive) return
    finishCalligraphyFlight()
  }
}

function finishCalligraphyFlight() {
  flight = null
  if (calliOverlayRef.value) calliOverlayRef.value.textContent = ''
  setFlightGlyphsHidden(false)
  // 交还真实 svg：把平滑显示进度瞬时对齐到当前滚动状态，避免归位后描边回跳
  drawStartT = drawStartT || performance.now()
  displayP = 1
  lastFrameT = performance.now()
  updateCalligraphy()
  if (!flyActive && !scrollFlight) endHeroIntroLock()
}
// ---------- 开场书法轨迹飞行结束 ----------

// 静止或完全退场的卡片不申请帧。书法、摆锤与 DOM 状态变化共用一次同步。
function queueShardSync() {
  if (isMobile || shatterRafId || !motion.matches || shatterP === 1 || scrollFlight) return
  shatterRafId = requestAnimationFrame(shatterLoop)
}

function shatterLoop() {
  shatterRafId = 0
  if (!motion.matches || shatterP === 1 || scrollFlight) return
  if (flyActive) {
    const q = clamp01((performance.now() - flyStartT) / (FLY_DURATION * 1000))
    if (q >= 1) finishHeroFlyIn()
    else {
      applyFlyIn(q)
      queueShardSync()
    }
    return
  }
  syncShardContent()
}

function setShatter(p) {
  if (flyActive || !motion.matches || shatterP === p) return
  if (!shatterP) syncShatterRect()
  const wasHidden = shatterP === 1
  shatterP = p
  if (wasHidden || p === 1) {
    syncWavePlayback()
    if (wasHidden) {
      syncShardContent()
      syncWaveCanvas()
    }
  }
  applyShatter(p)
}

// 循环使用首屏的同一套碎片和笔画，但由滚动取样，不启动首访的计时器和输入锁。
let scrollFlight = null
function replayIntro(q) {
  if (q <= 0 || q >= 1) {
    if (!scrollFlight) return
    finishCalligraphyFlight()
    scrollFlight = null
    ghostRef.value.style.opacity = ''
    applyShatter(shatterP)
    return
  }
  const w = innerWidth, h = innerHeight
  const refresh = !scrollFlight || scrollFlight.w !== w || scrollFlight.h !== h
  scrollFlight = { q, w, h }
  if (refresh) {
    syncShatterRect()
    startCalligraphyFlight(0)
  }
  applyFlyIn(q)
  updateCalligraphyFlight(q * FLY_DURATION * 1000)
}

defineExpose({ cardRef, ghostRef, setShatter, replayIntro })

function onMotionChange() {
  if (motion.matches) {
    buildShatter()
  } else {
    if (flyActive) finishHeroFlyIn()
    if (flight) finishCalligraphyFlight()
    cardRef.value.style.opacity = ''
    shatterRef.value.style.visibility = 'hidden'
  }
  syncWavePlayback()
}
// ---------- 卡片碎裂结束 ----------
let audioContext = null
let analyser = null
let source = null
let audioElement = null
let animationId = null
let dataArray = null
let audioInitPromise = null // initAudio 单例：并发调用共享同一次初始化，失败可重试
let playPending = false // play() 在途标志：异步窗口内不重复发起，杜绝 play/pause 竞态风暴
let avatarRadius = 175

const isDark = ref(false)

let fadeObserver = null
let themeObserver = null
let heroVisible = true

const checkTheme = () => {
  const wasDark = isDark.value
  isDark.value = document.documentElement.classList.contains('dark')
  
  if (wasDark !== isDark.value) {
   
    if (waveCanvas.value) {
      const ctx = waveCanvas.value.getContext('2d')
      ctx.clearRect(0, 0, 600, 600)
    }
  }
}

onMounted(() => {
  checkTheme()
  shatterClockT = performance.now()
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)

  themeObserver = new MutationObserver(() => {
    checkTheme()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })

  // 手机首页不随页面滚动碎裂：不创建碎片 DOM，也不启动书法/碎裂的逐帧循环。
  if (isMobile) return
  window.addEventListener('resize', scheduleRebuild)
  motion.addEventListener('change', onMotionChange)

  // 书法描边：先于碎片克隆初始化，让克隆体拿到相同的 dasharray/dashoffset 初始态；
  // mounted 同步置初始 offset（避免首帧闪现完整字形），再启动绘制循环；
  // 起笔时刻由 updateCalligraphy 检测遮罩卸载后决定
  initCalligraphyStrokes()

  // 卡片碎裂：先建好碎片克隆与红线；卡片尺寸变化时重建
  buildShatter()
  window.addEventListener('hero-fly-in', startHeroFlyIn)
  if (window.ResizeObserver && cardRef.value) {
    cardObserver = new ResizeObserver(scheduleRebuild)
    cardObserver.observe(cardRef.value)
  }
  calligraphyLoop()

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.target === heroRef.value) {
        heroVisible = entry.isIntersecting
        syncWavePlayback()
      } else if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        obs.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })

  cardRef.value.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el))
  observer.observe(heroRef.value)
  fadeObserver = observer
})

const toggleAudio = async () => {
  if (isPlaying.value) {
    pauseAudio()
    return
  }
  // 与摆锤拖拽共用同一条带竞态守卫的播放路径
  await ensurePlaying()
}

// ---------- 音量摆锤：玻璃药丸胶囊在头像圆内水平滑动 ----------
// 模型：阻尼水平弹簧振子（x 为偏离圆心的水平位移）。胶囊沿水平直径滑动，
// 两条弹弓线固定锚在圆框正上/正下，拖离中心时绷紧拉长；
// 圆框左右缘各有磁吸星环底座：胶囊被吸到左缘入座时覆上头像玻璃遮罩，吸到右缘入座时溶解移除。
// 遮罩只随「吸附入座」的左右状态转换切换——中途抬起、松手摆动、未入座都不改变它。
// 拖拽时 x 跟随指针并即时映射音量 vol = 1 - |x|/xMax（居中最响，向两缘递减）；
// 松手超过阈值锁定到边缘并暂停，松手中途则带惯性来回摆动；
// 从边缘拖回中间自动恢复播放。播放/暂停全部由拖拽物理承担，无轻点开关。
// 初始为暂停：胶囊加载后由弹簧从圆心滑入左槽落座（此时头像清晰无遮罩）
const swingHost = ref(null)
const capsuleRef = ref(null)
const lineLRef = ref(null)
const lineRRef = ref(null)
const dockLRef = ref(null)
const dockRRef = ref(null)
const swingDragging = ref(false)
const swingLatched = ref(-1) // -1=锁在左缘 0=未锁 1=锁在右缘；初始暂停 → 落座左缘
const glassBlurred = ref(false) // 头像玻璃模糊遮罩是否覆上；仅左右吸附入座时翻转
const volumePct = ref(100)

watch(swingLatched, (v) => {
  if (v === 1) glassBlurred.value = true
  else if (v === -1) glassBlurred.value = false
})
function queueSwingSync() {
  swingDirty = true
  queueShardSync()
}
watch([swingLatched, swingDragging, isPlaying, glassBlurred], queueSwingSync, { flush: 'post' })

const SWING = {
  xOff: 0.85, // 松手超过 85% 行程判定为「拖入底座」→ 关闭
  halfLen: 27, // 胶囊半长（与 CSS 尺寸 54px 对应）
  tiltMax: 10, // 拉离中心时的最大倾角（度，被线拽向中心的姿态）
  w0: 5.2, // 固有角频率 → 摆动周期约 1.2s
  damp: 1.1, // 阻尼：摆两三个来回后稳住
}
let posX = 0 // 当前水平位移
let velX = 0 // 水平速度
let swingR = 165 // 头像半径
let swingXMax = 137 // 滑动半行程
let swingRafId = 0
let lastSwingT = 0
let grabDX = 0 // 按下时指针水平位置与胶囊位移的差值：相对拖拽基准
const velHist = [] // 最近 ~120ms 的位移轨迹，松手时估算拽动方向与惯性

function volumeFromX() {
  return clamp01(1 - Math.abs(posX) / swingXMax)
}

function applyVolume() {
  const v = volumeFromX()
  volumePct.value = Math.round(v * 100)
  capsuleRef.value?.style.setProperty('--vol', `${v}`)
  if (audioElement) audioElement.volume = v
  return v
}

function setLine(el, x1, y1, x2, y2) {
  el.setAttribute('x1', x1.toFixed(1))
  el.setAttribute('y1', y1.toFixed(1))
  el.setAttribute('x2', x2.toFixed(1))
  el.setAttribute('y2', y2.toFixed(1))
}

function renderSwing() {
  const cap = capsuleRef.value
  if (!cap) return
  queueSwingSync()
  // 接近胶囊仓时倾角逐臂归零（仓是竖直的，入座前竖直对齐）；
  // 中段则朝圆心微倾（被两条弹弓线拽着的感觉）
  const prox = Math.abs(posX) / swingXMax
  const near = clamp01((prox - 0.7) / 0.3)
  const tilt = -(posX / swingXMax) * SWING.tiltMax * (1 - near)
  cap.style.transform = `translate(${posX.toFixed(1)}px, 0px) rotate(${tilt.toFixed(1)}deg)`
  // 上下端点（含倾斜）
  const rad = (tilt * Math.PI) / 180
  const sinT = Math.sin(rad)
  const cosT = Math.cos(rad)
  const tx = posX - SWING.halfLen * sinT
  const ty = -SWING.halfLen * cosT
  const bx = posX + SWING.halfLen * sinT
  const by = SWING.halfLen * cosT
  // 弹弓式连线：锚点固定在圆框正上/正下（12/6 点钟），拖离中心时线被绷紧拉长，
  // 呈拉扯感（而非跟着胶囊滑到同侧），松手回弹的物理方向一目了然
  if (lineLRef.value) setLine(lineLRef.value, 0, -swingR, tx, ty)
  if (lineRRef.value) setLine(lineRRef.value, 0, swingR, bx, by)

  // 磁吸星环底座：越接近对应端越亮（吸引感）；锁定且真正抵达圆缘（97% 行程）才判定入座，
  // 磁爪合拢包住胶囊并释放一圈脉冲——初始弹簧滑入与松手锁定都在「到达瞬间」触发
  const seated = Math.abs(posX) >= swingXMax * 0.97
  const setDockState = (el, sign) => {
    if (!el) return
    const pull = sign < 0 ? (posX <= 0 ? near : 0) : (posX >= 0 ? near : 0)
    el.style.opacity = (0.35 + 0.65 * pull).toFixed(3)
    el.classList.toggle('is-seated', swingLatched.value === sign && seated)
  }
  setDockState(dockLRef.value, -1)
  setDockState(dockRRef.value, 1)
}

function updateSwingGeometry() {
  const wrapper = swingHost.value?.parentElement
  if (!wrapper) return
  swingR = wrapper.clientWidth / 2
  // 滑轨终点 = 圆缘：胶囊停靠时中心恰在圆缘，被圆外的磁吸星环底座抱合
  swingXMax = swingR
  setDock(dockLRef.value, -swingR)
  setDock(dockRRef.value, swingR)
  for (const shard of shardEls) {
    setDock(shard.docks[0], -swingR)
    setDock(shard.docks[1], swingR)
  }
  renderSwing()
  startSwing()
}

function setDock(el, cx) {
  if (!el) return
  el.querySelector('.swing-dock-inner')?.setAttribute('transform', `translate(${cx.toFixed(1)} 0)`)
}

function startSwing() {
  if (swingRafId || swingDragging.value) return
  lastSwingT = performance.now()
  swingRafId = requestAnimationFrame(swingLoop)
}

function swingLoop() {
  swingRafId = 0
  const now = performance.now()
  const dt = Math.min(Math.max((now - lastSwingT) / 1000, 0.001), 0.033)
  lastSwingT = now
  if (!swingDragging.value && capsuleRef.value) {
    if (!motion.matches) {
      posX = swingLatched.value * swingXMax
      velX = 0
    } else if (swingLatched.value !== 0) {
      // 弹簧吸到锁定边缘，带一点回摆稳住（不许越过滑轨边界）
      const target = swingLatched.value * swingXMax
      velX += (-SWING.w0 * SWING.w0 * (posX - target) - SWING.damp * velX) * dt
      posX += velX * dt
      if (posX < -swingXMax) {
        posX = -swingXMax
        velX = 0
      } else if (posX > swingXMax) {
        posX = swingXMax
        velX = 0
      }
    } else {
      // 阻尼弹簧：松手后按拽动方向的惯性来回摆动，撞到圆缘轻微反弹
      velX += (-SWING.w0 * SWING.w0 * posX - SWING.damp * velX) * dt
      posX += velX * dt
      if (posX < -swingXMax) {
        posX = -swingXMax
        velX = Math.abs(velX) * 0.35
      } else if (posX > swingXMax) {
        posX = swingXMax
        velX = -Math.abs(velX) * 0.35
      }
      if (Math.abs(posX) < 0.2 && Math.abs(velX) < 5) {
        posX = 0
        velX = 0
      }
    }
    applyVolume()
    renderSwing()
    // 到达静止点即休眠，改变头像尺寸或松手后再唤醒。
    if (velX !== 0 || posX !== swingLatched.value * swingXMax) {
      swingRafId = requestAnimationFrame(swingLoop)
    }
  }
}

function xFromPointer(e) {
  const wrapper = swingHost.value?.parentElement
  if (!wrapper) return
  const rect = wrapper.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  // 相对拖拽：胶囊跟随指针相对按下点的位移，而不是吸附到指针绝对位置
  posX = Math.max(-swingXMax, Math.min(swingXMax, e.clientX - cx + grabDX))
}

// 松手惯性：取轨迹窗口首尾的位移差——反映这一下的拽动方向，而非静止位置
function releaseVelocity() {
  if (velHist.length < 2) return 0
  const a = velHist[0]
  const b = velHist[velHist.length - 1]
  const dt = (b.t - a.t) / 1000
  if (dt < 0.005) return 0
  return Math.max(-1500, Math.min(1500, (b.x - a.x) / dt))
}

async function ensurePlaying() {
  if (playPending) return
  playPending = true
  try {
    await ensureAudioInited()
    await playAudio()
  } catch (err) {
    // AbortError = play() 被随后的 pause() 正常打断（拖到边缘关闭），静默即可
    const name = err instanceof Error ? err.name : String(err)
    if (name !== 'AbortError') console.warn('音频播放失败:', err)
  } finally {
    playPending = false
  }
}

/** initAudio 单例：首次初始化未完成的窗口内，所有并发调用共享同一个 Promise，
 *  避免重复 new Audio() / new AudioContext() 互相覆盖泄漏；失败清缓存允许重试 */
function ensureAudioInited() {
  if (!audioInitPromise) {
    audioInitPromise = Promise.resolve(initAudio()).then(() => {
      if (!audioContext || !audioElement) throw new Error('音频初始化未完成')
    })
    audioInitPromise.catch(() => {
      audioInitPromise = null
    })
  }
  return audioInitPromise
}

function onCapsulePointerDown(e) {
  capsuleRef.value?.setPointerCapture(e.pointerId)
  swingDragging.value = true
  velX = 0
  velHist.length = 0
  // 记住按下时指针与胶囊的偏差，之后只按拖动方向/距离移动胶囊
  const wrapper = swingHost.value?.parentElement
  if (wrapper) {
    const rect = wrapper.getBoundingClientRect()
    grabDX = posX - (e.clientX - (rect.left + rect.width / 2))
  }
}

function onCapsulePointerMove(e) {
  if (!swingDragging.value) return
  xFromPointer(e)
  // 记录最近 ~120ms 的位移轨迹，松手时用窗口首尾差估算惯性
  const now = performance.now()
  velHist.push({ t: now, x: posX })
  while (velHist.length && now - velHist[0].t > 120) velHist.shift()

  const v = applyVolume()
  // 拖回中间区间 → 解除锁定并恢复播放
  if (swingLatched.value !== 0 && Math.abs(posX) < swingXMax * SWING.xOff) {
    swingLatched.value = 0
  }
  if (v <= 0) {
    if (isPlaying.value) pauseAudio()
  } else if (swingLatched.value === 0 && !isPlaying.value) {
    void ensurePlaying()
  }
  renderSwing()
}

function onCapsulePointerUp() {
  if (!swingDragging.value) return
  swingDragging.value = false

  velX = releaseVelocity()
  if (Math.abs(posX) >= swingXMax * SWING.xOff) {
    // 拖到边缘：锁定关闭，摆锤停在边缘
    swingLatched.value = posX > 0 ? 1 : -1
    pauseAudio()
  } else {
    // 中途松手：按拽动方向带惯性摆动
    swingLatched.value = 0
    if (!isPlaying.value) void ensurePlaying()
  }
  startSwing()
}
// ---------- 音量摆锤结束 ----------

const initAudio = async () => {
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
    analyser = audioContext.createAnalyser()
    analyser.fftSize = 256
    
    audioElement = new Audio(musicSource)
    audioElement.loop = true
    audioElement.crossOrigin = 'anonymous'
    
    source = audioContext.createMediaElementSource(audioElement)
    source.connect(analyser)
    analyser.connect(audioContext.destination)
    
    const bufferLength = analyser.frequencyBinCount
    dataArray = new Uint8Array(bufferLength)
  } catch (error) {
    console.error('音频初始化失败:', error)
  }
}

const playAudio = async () => {
  if (audioContext && audioContext.state === 'suspended') {
    await audioContext.resume()
  }

  if (audioElement) {
    await audioElement.play()
    isPlaying.value = true
    syncWavePlayback()
  }
}

const pauseAudio = () => {
  if (audioElement) {
    audioElement.pause()
    isPlaying.value = false
  }
  syncWavePlayback()
  syncWaveCanvas()
}

// 首屏退场只暂停频谱绘制，音量与播放位置不受滚动影响。
function syncWavePlayback() {
  if (isPlaying.value && (isMobile || (motion.matches ? shatterP < 1 : heroVisible))) {
    if (animationId === null) startWaveAnimation()
  } else if (animationId !== null) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
}

const startWaveAnimation = () => {
  const canvas = waveCanvas.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  let last = 0
  const animate = (now) => {
    animationId = requestAnimationFrame(animate)
    if (now - last < 1000 / 60 - 0.5) return
    last = now
    const time = now * 0.0012
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    if (analyser && isPlaying.value) {
      analyser.getByteFrequencyData(dataArray)
      
      const centerX = 300
      const centerY = 300
      // 声纹与头像之间的间距
      const gap = 30
      // 声纹的基础半径（基于头像大小）
      const radius = avatarRadius + gap
      
      // 声纹的数量
      const bars = 80
      const angleStep = (Math.PI * 2) / bars
      
      for (let i = 0; i < bars; i++) {
        const angle = i * angleStep
        const frequency = dataArray[i] || 0
        const normalizedFreq = frequency / 255
        
        // 添加一些噪声使声纹更自然
        const noise1 = Math.sin(i * 0.8) * 0.5
        const noise2 = Math.cos(i * 0.5) * 0.3
        const noise3 = Math.sin(i * 1.2) * 0.2
        const noise = noise1 + noise2 + noise3
        // 声纹高度计算：基于音频频率，添加噪声和基础值
        const barHeight = Math.max(2, normalizedFreq * 40 + 5 + noise * 25)
        
        const x1 = centerX + Math.cos(angle) * (radius - barHeight / 2)
        const y1 = centerY + Math.sin(angle) * (radius - barHeight / 2)
        const x2 = centerX + Math.cos(angle) * (radius + barHeight / 2)
        const y2 = centerY + Math.sin(angle) * (radius + barHeight / 2)
        
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
        
        const alpha = 0.4 + normalizedFreq * 0.6
        gradient.addColorStop(0, `rgba(110, 188, 255, ${alpha})`)
        gradient.addColorStop(isDark.value ? 0.4 : 0.5, `rgba(231, 245, 255, ${0.6 + normalizedFreq * 0.4})`)
        if (isDark.value) gradient.addColorStop(0.69, `rgba(230, 180, 239, ${alpha})`)
        gradient.addColorStop(1, isDark.value ? `rgba(255, 216, 138, ${alpha})` : `rgba(255, 156, 189, ${alpha})`)
        
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.strokeStyle = gradient
        // 声纹粗细计算：基于音频频率
        ctx.lineWidth = 1.5 + normalizedFreq * 2
        ctx.lineCap = 'round'
        ctx.stroke()
      }
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(117, 190, 255, 0.25)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      
      for (let i = 0; i < 8; i++) {
        const ringRadius = radius + 30 + Math.sin(time + i) * 10
        const opacity = (Math.sin(time * 1.5 + i) + 1) / 2 * 0.15
        
        ctx.beginPath()
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2)
        ctx.strokeStyle = isDark.value 
          ? `rgba(175, 219, 255, ${opacity})`
          : `rgba(255, 156, 189, ${opacity})`
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }
    syncWaveCanvas()
  }
  
  animate(performance.now())
}

const resizeCanvas = () => {
  const canvas = waveCanvas.value
  const avatar = avatarElement.value
  if (canvas && avatar) {
    canvas.width = 600
    canvas.height = 600

    const avatarRect = avatar.getBoundingClientRect()
    avatarRadius = avatarRect.width / 2
  }

  updateSwingGeometry()
}



onBeforeUnmount(() => {
  if (drawRafId) {
    cancelAnimationFrame(drawRafId)
  }

  if (shatterRafId) {
    cancelAnimationFrame(shatterRafId)
  }
  clearTimeout(rebuildTimer)
  if (cardObserver) {
    cardObserver.disconnect()
    cardObserver = null
  }

  if (swingRafId) {
    cancelAnimationFrame(swingRafId)
  }

  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  
  if (audioElement) {
    audioElement.pause()
    audioElement = null
  }
  
  if (source) {
    source.disconnect()
    source = null
  }
  
  if (analyser) {
    analyser.disconnect()
    analyser = null
  }
  
  if (audioContext) {
    audioContext.close()
    audioContext = null
  }
  
  window.removeEventListener('resize', resizeCanvas)
  window.removeEventListener('resize', scheduleRebuild)
  motion.removeEventListener('change', onMotionChange)
  window.removeEventListener('hero-fly-in', startHeroFlyIn)
  endHeroIntroLock()

  if (themeObserver) {
    themeObserver.disconnect()
    themeObserver = null
  }

  if (fadeObserver) {
    fadeObserver.disconnect()
    fadeObserver = null
  }
})

</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: visible;
  background: transparent;
  /* 给顶部导航避让，卡片下方留出完整的近岸水纹。 */
  padding-top: clamp(0px, 500px - 60vh, 80px);
}

/* .hero 是 flex 容器，container 作为 flex item 会按内容收缩；
   玻璃框需要随视口铺开，强制占满可用宽度（仍受 max-width 1200 约束） */
.hero .container {
  width: 100%;
}

.yu, .nuo {
    display: inline-block;
    /* 新轨迹宽高比不同（121:110 / 94:110），按等高排布保证两字大小一致 */
    height: 140px;
    width: auto;
}

.fade-in-up {
  opacity: 0;
  transform: translateY(30px);
  /* 默认不触发动画，进入视口时添加 .is-visible 来启动动画 */
}

.fade-in-up.is-visible {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* 标题动画 */
.hero-title.fade-in-up {
  animation-delay: 0.1s;
}

/* 欢迎语动画 */
.hero-welcome.fade-in-up {
  animation-delay: 0.5s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 确保动画只在首次加载时触发 */
.hero-title,
.hero-welcome {
  opacity: 0; /* 初始状态隐藏 */
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 2;
  isolation: isolate;
  overflow: visible;

  /* 紧凑上限：卡片贴住内容，宽屏不再拉满，窄屏仍随视口铺开 */
  max-width: 860px;
  margin-inline: auto;

  /* Liquid Glass 主玻璃板：透光冷白渐变 + 真实折射边缘 + 背景模糊 + 静态高光 */
  padding: 3rem 3.5rem;
  border-radius: 36px;
  background:
    radial-gradient(130% 120% at 12% 6%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0) 62%),
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.26) 0%,
      rgba(255, 255, 255, 0.07) 46%,
      rgba(255, 255, 255, 0.16) 100%
    );
  /* 先写纯模糊的降级声明，再叠加 SVG 位移折射；不支持 url() 滤镜的浏览器自动保留上一行 */
  -webkit-backdrop-filter: blur(18px) saturate(190%);
  backdrop-filter: blur(18px) saturate(190%);
  backdrop-filter: blur(16px) saturate(190%) url(#lg-refract-hero);
  border: 1px solid rgba(255, 255, 255, 0.52);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.85),
    inset 0 -1px 1px rgba(255, 255, 255, 0.24),
    inset 0 0 28px rgba(255, 255, 255, 0.1),
    0 30px 80px -18px rgba(31, 45, 61, 0.32),
    0 8px 24px rgba(31, 45, 61, 0.1);
}

/* 玻璃切边高光：1px 渐变亮环（遮罩挖空中间，只留边缘） */
.hero-content::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.96) 0%,
    rgba(255, 255, 255, 0.3) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(255, 255, 255, 0.16) 68%,
    rgba(255, 255, 255, 0.6) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0.88;
}

.hero-text,
.hero-visual {
  position: relative;
  z-index: 1;
}

.dark .hero-content {
  background:
    radial-gradient(130% 120% at 14% 6%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 38%, rgba(255, 255, 255, 0) 64%),
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.13) 0%,
      rgba(255, 255, 255, 0.03) 46%,
      rgba(var(--accent-rgb), 0.09) 100%
    );
  border-color: rgba(255, 255, 255, 0.24);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    inset 0 -1px 0 rgba(255, 255, 255, 0.08),
    inset 0 0 30px rgba(var(--accent-rgb), 0.09),
    0 32px 84px -18px rgba(0, 0, 0, 0.68),
    0 10px 26px rgba(0, 0, 0, 0.36);
}

.dark .hero-content::before {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.2) 26%,
    rgba(255, 255, 255, 0) 48%,
    rgba(var(--accent-soft-rgb), 0.16) 68%,
    rgba(var(--accent-soft-rgb), 0.46) 100%
  );
}

.hero-title {
  font-size: 3.4rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.4rem;
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
}

.hello-line {
  font-size: 0.6em;
  font-weight: 600;
  letter-spacing: 0.42em;
  text-indent: 0.42em;
  background: linear-gradient(90deg, #2f3f4c 0%, #5a6f82 55%, #a54479 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.dark .hello-line {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.calligraphy-line {
  display: flex;
  align-items: center;
  gap: 14px;
}

/* 开场书法飞行覆盖层：固定视口坐标，余诺从图中位置描边后归位到卡片内 */
.calligraphy-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  overflow: hidden;
  pointer-events: none;
}

/* 入场动画滚动守卫：透明全屏层，落在 3D 转场层（9998）下方覆盖页面，拦截滚轮/触摸滚动键 */
.intro-scroll-guard {
  position: fixed;
  inset: 0;
  z-index: 9000;
  background: transparent;
  pointer-events: auto;
  touch-action: none;
  overscroll-behavior: contain;
  cursor: default;
}

/* 欢迎语：衬线编辑排版 + 极细引导线；
   纸面墨色衬线取 Anthropic 的沉静编辑感，克制字距与缓慢流光取 Apple 的精度 */
.hero-welcome {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin: 0.15rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.06rem, 1.5vw, 1.32rem);
  line-height: 1.5;
  letter-spacing: 0.01em;
}

.welcome-mark {
  flex: none;
  width: 2.2rem;
  height: 1px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(35, 48, 60, 0), rgba(35, 48, 60, 0.4));
}

/* 直接裁剪背景作字色：取湖畔晨曦（粉云 → 天蓝 → 湖水 → 暖光）与银河夜空（暖星核 → 月白 → 星蓝）的
   真实场景色，用 background-clip:text 把这一小片「背景」裁进字形里，再缓慢平移让色彩像水光流动 */
.welcome-text {
  background-image: linear-gradient(
    106deg,
    #873063 0%,
    #294c94 26%,
    #254f83 50%,
    #295196 72%,
    #943c67 100%
  );
  background-size: 200% 100%;
  background-position: 0% 50%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: welcome-sheen 11s ease-in-out infinite alternate;
}

.welcome-accent {
  font-weight: 600;
  font-style: italic;
  letter-spacing: 0.015em;
}

/* 波浪号独立裁剪同一套背景色：自带 transform 动画不会切断父级字色裁剪 */
.welcome-tilde {
  display: inline-block;
  margin-left: 0.18em;
  font-style: normal;
  font-weight: 700;
  background-image: linear-gradient(120deg, #ae517c 0%, #a54479 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  transform-origin: center bottom;
  animation: welcome-tilde 5.2s ease-in-out infinite;
}

.dark .welcome-mark {
  background: linear-gradient(90deg, rgba(232, 235, 247, 0), rgba(var(--accent-soft-rgb), 0.5));
}

.dark .welcome-text {
  background-image: linear-gradient(
    106deg,
    #ffe4b2 0%,
    #dceaff 28%,
    #b3ccff 52%,
    var(--accent-pink) 74%,
    #fff0cf 100%
  );
}

.dark .welcome-tilde {
  background-image: linear-gradient(120deg, #fff0cf 0%, #ffd79c 100%);
}

@keyframes welcome-sheen {
  from {
    background-position: 0% 50%;
  }
  to {
    background-position: 100% 50%;
  }
}

@keyframes welcome-tilde {
  0%, 100% {
    transform: translateY(0) rotate(-5deg);
    opacity: 0.78;
  }
  50% {
    transform: translateY(-2px) rotate(5deg);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .welcome-text,
  .welcome-tilde {
    animation: none;
  }
}

.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.avatar-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: visible;
}

/* 画框般的环绕光环 */
.avatar-wrapper::before {
  content: '';
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: var(--gradient-primary);
  mask: radial-gradient(closest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px)),
    repeating-conic-gradient(#000 0deg 1.6deg, transparent 1.6deg 3deg);
  mask-composite: intersect;
  opacity: 0.85;
  animation: art-spin 48s linear infinite;
  /* 碎片克隆的负延迟由 .shatter-layer 上的 --spin-delay 注入，对齐原卡片旋转相位 */
  animation-delay: var(--spin-delay, 0s);
  pointer-events: none;
}

.avatar-wrapper::after {
  content: '';
  position: absolute;
  inset: -44px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(var(--accent-rgb), .28) 0%, transparent 70%);
  opacity: 0.55;
  filter: blur(8px);
  pointer-events: none;
}

@keyframes art-spin {
  to {
    transform: rotate(360deg);
  }
}

.wave-canvas {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  z-index: 1;
  pointer-events: none;
  filter: blur(0.3px);
  opacity: 0.95;
}

.avatar {
  width: 330px;
  height: 330px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow:
    0 0 0 5px var(--bg-card),
    0 0 0 7px rgba(255, 255, 255, 0.35),
    0 18px 50px rgba(30, 64, 60, 0.22),
    0 0 60px var(--shadow-glow);
  position: relative;
  z-index: 2;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 禁止原生图片拖拽：否则拖摆锤时浏览器会劫持手势去拖头像（pointercancel） */
  -webkit-user-drag: none;
  user-select: none;
}

/* 头像玻璃遮罩：初始（胶囊停靠左缘）不显示，头像保持清晰；右缘吸附时覆上磨砂玻璃并模糊 */
.avatar-glass {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: 50%;
  overflow: hidden;
  pointer-events: none;
  background:
    linear-gradient(125deg,
      rgba(255, 255, 255, 0.44) 0%,
      rgba(255, 255, 255, 0.12) 26%,
      rgba(255, 255, 255, 0) 48%,
      rgba(255, 255, 255, 0.14) 78%,
      rgba(255, 255, 255, 0.32) 100%),
    radial-gradient(90% 70% at 28% 16%, rgba(255, 255, 255, 0.5), transparent 62%),
    linear-gradient(180deg, rgba(220, 245, 255, 0.16), rgba(200, 230, 255, 0.06));
  backdrop-filter: blur(0px) saturate(1);
  -webkit-backdrop-filter: blur(0px) saturate(1);
  box-shadow:
    inset 0 0 0 1.5px rgba(255, 255, 255, 0.42),
    inset 0 12px 28px rgba(255, 255, 255, 0.2),
    inset 0 -18px 34px rgba(105, 200, 235, 0.12);
  opacity: 0;
  transition:
    opacity 0.55s ease,
    backdrop-filter 0.55s ease,
    -webkit-backdrop-filter 0.55s ease;
}

/* 胶囊吸附到右缘：玻璃遮罩覆上并模糊头像；回到左缘重新恢复清晰 */
.avatar.is-glass-blurred .avatar-glass {
  opacity: 1;
  backdrop-filter: blur(5px) saturate(1.12);
  -webkit-backdrop-filter: blur(5px) saturate(1.12);
}

.dark .avatar-glass {
  background:
    linear-gradient(125deg,
      rgba(255, 255, 255, 0.24) 0%,
      rgba(255, 255, 255, 0.06) 26%,
      rgba(255, 255, 255, 0) 48%,
      rgba(255, 255, 255, 0.08) 78%,
      rgba(255, 255, 255, 0.18) 100%),
    radial-gradient(90% 70% at 28% 16%, rgba(210, 235, 255, 0.28), transparent 62%),
    linear-gradient(180deg, rgba(var(--accent-rgb), 0.14), rgba(25, 65, 118, 0.12));
  box-shadow:
    inset 0 0 0 1.5px rgba(255, 255, 255, 0.2),
    inset 0 12px 28px rgba(210, 235, 255, 0.12),
    inset 0 -18px 34px rgba(70, 144, 230, 0.16);
}



/* ---------- 音量摆锤 ---------- */
/* 宿主零尺寸锚点在头像中心，子元素用相对中心的坐标摆放，overflow 均可见 */
.swing-volume {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  z-index: 10;
}

.swing-lines {
  position: absolute;
  left: -320px;
  top: -320px;
  width: 640px;
  height: 640px;
  overflow: visible;
  pointer-events: none;
}

.swing-line {
  stroke: rgba(var(--accent-rgb), 0.55);
  stroke-width: 2;
  stroke-linecap: round;
  filter: drop-shadow(0 0 4px rgba(var(--accent-rgb), 0.45));
  transition: stroke 0.25s ease;
}

/* 磁吸星环底座：软光环 + 双层引力轨道 + 上下抱合磁爪 + 环绕粒子 + 入座脉冲。
   未入座：磁爪张开呼吸；靠近时整体点亮；入座：磁爪合拢抱紧胶囊并释放一次扩散脉冲 */
.swing-dock {
  transition: opacity 0.25s ease;
}

.swing-dock-aura {
  fill: url(#dockAuraLight);
  transform-box: fill-box;
  transform-origin: center;
  animation: dock-aura-breathe 2.8s ease-in-out infinite;
}

.swing-dock-field {
  fill: none;
  stroke: rgba(var(--accent-rgb), 0.42);
  stroke-width: 1.3;
  stroke-dasharray: 2 5;
  stroke-linecap: round;
  transform-box: fill-box;
  transform-origin: center;
  animation: dock-field-breathe 3.4s ease-in-out infinite;
}

/* 内托：胶囊入座后盛住它的半透明发光仓底 */
.swing-dock-bed {
  fill: rgba(255, 255, 255, 0.1);
  stroke: rgba(var(--accent-rgb), 0.4);
  stroke-width: 1.2;
  stroke-dasharray: 3 4;
  transition: fill 0.3s ease, stroke 0.3s ease;
}

.swing-dock-claw {
  transform-box: fill-box;
  transform-origin: center;
  filter: drop-shadow(0 0 3px rgba(var(--accent-rgb), 0.55));
  transition:
    transform 0.42s cubic-bezier(0.34, 1.4, 0.64, 1),
    filter 0.3s ease;
}

.swing-dock-claw path {
  fill: none;
  stroke: url(#dockClawLight);
  stroke-width: 3;
  stroke-linecap: round;
}

.swing-dock-claw circle {
  fill: rgba(255, 255, 255, 0.95);
  stroke: rgba(var(--accent-rgb), 0.75);
  stroke-width: 0.8;
}

/* 未入座：上下磁爪向外张开，像张开的磁力夹 */
.swing-dock .swing-dock-claw--top {
  transform: translateY(-7px) rotate(-6deg);
}

.swing-dock .swing-dock-claw--bottom {
  transform: translateY(7px) rotate(6deg);
}

.swing-dock-orbit {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0.55;
  animation: dock-orbit 5.6s linear infinite;
  transition: opacity 0.3s ease;
}

.swing-dock-orbit circle {
  fill: rgba(255, 255, 255, 0.96);
  stroke: rgba(var(--accent-rgb), 0.85);
  stroke-width: 0.9;
}

/* 入座脉冲：类名加上瞬间扩散一圈后淡出 */
.swing-dock-burst {
  fill: none;
  stroke: rgba(var(--accent-rgb), 0.85);
  stroke-width: 2.2;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  pointer-events: none;
}

/* 入座：磁爪合拢抱紧胶囊、内托与光环点亮、脉冲扩散 */
.swing-dock.is-seated .swing-dock-claw {
  transform: none;
  filter: drop-shadow(0 0 7px rgba(var(--accent-rgb), 0.85));
}

.swing-dock.is-seated .swing-dock-claw path {
  stroke-width: 3.4;
}

.swing-dock.is-seated .swing-dock-aura {
  animation: none;
  opacity: 0.95;
}

.swing-dock.is-seated .swing-dock-field {
  animation: none;
  stroke: rgba(var(--accent-rgb), 0.8);
  stroke-dasharray: 3 4;
  transform: scale(1.02);
}

.swing-dock.is-seated .swing-dock-bed {
  fill: rgba(var(--accent-rgb), 0.2);
  stroke: rgba(var(--accent-rgb), 0.78);
}

.swing-dock.is-seated .swing-dock-orbit {
  opacity: 1;
}

.swing-dock.is-seated .swing-dock-burst {
  animation: dock-burst 0.62s cubic-bezier(0.16, 0.84, 0.44, 1);
}

.swing-dock.is-seated {
  filter: drop-shadow(0 0 7px rgba(var(--accent-rgb), 0.7));
}

@keyframes dock-aura-breathe {
  0%, 100% { opacity: 0.45; transform: scale(0.95); }
  50% { opacity: 0.78; transform: scale(1.05); }
}

@keyframes dock-field-breathe {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.72; transform: scale(1.05); }
}

@keyframes dock-orbit {
  to { transform: rotate(360deg); }
}

@keyframes dock-burst {
  0% { opacity: 0.85; transform: scale(0.88); stroke-width: 2.6; }
  100% { opacity: 0; transform: scale(1.55); stroke-width: 0.6; }
}

.swing-volume.is-dragging .swing-line {
  stroke: rgba(var(--accent-rgb), 0.95);
}

/* 玻璃药丸外壳（参考水中胶囊）：全圆头 + 顶部弧光 + 左右缘折射高光 + 通透底色 + 白色玻璃包边 */
.swing-capsule {
  position: absolute;
  left: -11px;
  top: -27px;
  width: 22px;
  height: 54px;
  border-radius: 999px;
  background:
    radial-gradient(130% 55% at 50% -18%, rgba(255, 255, 255, 0.65), rgba(255, 255, 255, 0) 60%),
    linear-gradient(90deg,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.1) 26%,
      rgba(255, 255, 255, 0) 46%,
      rgba(255, 255, 255, 0.22) 86%,
      rgba(255, 255, 255, 0.5) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(190, 235, 255, 0.08));
  border: 1.5px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 4px 20px rgba(var(--accent-rgb), 0.35),
    0 2px 6px rgba(0, 60, 90, 0.18),
    inset 0 0 0 1px rgba(255, 255, 255, 0.12),
    inset 0 -6px 10px rgba(var(--accent-rgb), 0.1);
  cursor: grab;
  touch-action: none;
  user-select: none;
  z-index: 11;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  transition: box-shadow 0.3s ease, filter 0.3s ease;
}

.swing-volume.is-dragging .swing-capsule {
  cursor: grabbing;
  box-shadow:
    0 8px 30px rgba(var(--accent-rgb), 0.55),
    0 2px 8px rgba(0, 60, 90, 0.22),
    inset 0 0 0 1px rgba(255, 255, 255, 0.2),
    inset 0 -6px 10px rgba(var(--accent-rgb), 0.14);
}

/* 内芯液体：液面高度 = 音量（--vol 由 JS 写入），顶缘亮一圈当液面反光 */
.swing-capsule::after {
  content: '';
  position: absolute;
  left: 3px;
  right: 3px;
  bottom: 3px;
  height: calc((100% - 6px) * var(--vol, 1));
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 156, 189, 0.95), rgba(var(--accent-rgb), 0.8));
  border-top: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow:
    inset 0 -4px 8px rgba(0, 110, 160, 0.35),
    0 0 10px rgba(255, 170, 204, 0.35);
  opacity: clamp(0, calc(var(--vol, 1) * 8), 1);
  transition: height 0.12s linear;
}

/* 液体内气泡：两层错位小圆点上浮，瓷砖周期滚动成无缝循环；音量归零即随液体消失 */
.swing-capsule::before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 999px;
  background:
    radial-gradient(circle 2px at 32% 22%, rgba(255, 255, 255, 0.9) 98%, transparent) 0 0 / 22px 44px repeat,
    radial-gradient(circle 1.5px at 68% 64%, rgba(255, 255, 255, 0.75) 98%, transparent) 11px 22px / 22px 44px repeat;
  opacity: calc(var(--vol, 1) * 0.8);
  animation: capsule-bubbles 2.6s linear infinite;
  animation-delay: var(--bubble-delay, 0s);
}

@keyframes capsule-bubbles {
  from {
    background-position: 0 0, 11px 22px;
  }
  to {
    background-position: 0 -44px, 11px -22px;
  }
}

/* 关闭（暂停）态：降饱和降亮度但玻璃感保留——停靠位置必须看得清；播放/暂停由液面排空与停靠位置表达 */
.swing-volume.is-off .swing-capsule {
  filter: saturate(0.6) brightness(0.9);
  box-shadow:
    0 4px 16px rgba(var(--accent-rgb), 0.15),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.swing-volume.is-off .swing-capsule::before {
  animation-play-state: paused;
}

.swing-volume.is-off .swing-line {
  stroke: rgba(var(--accent-rgb), 0.32);
  filter: none;
}

.swing-volume.is-off .swing-dock-field {
  stroke: rgba(var(--accent-rgb), 0.3);
}

.swing-volume.is-off .swing-dock-bed {
  fill: rgba(var(--accent-rgb), 0.08);
  stroke: rgba(var(--accent-rgb), 0.3);
}

.swing-volume.is-off .swing-dock-claw path {
  opacity: 0.72;
}

.swing-volume.is-off .swing-dock-orbit {
  opacity: 0.35;
}

.swing-volume.is-off .swing-dock.is-seated {
  filter: drop-shadow(0 0 5px rgba(var(--accent-rgb), 0.5));
}

/* 深色模式摆锤 */
.dark .swing-line {
  stroke: rgba(var(--accent-rgb), 0.55);
  filter: drop-shadow(0 0 4px rgba(var(--accent-rgb), 0.45));
}

.dark .swing-dock-aura {
  fill: url(#dockAuraDark);
}

.dark .swing-dock-field {
  stroke: rgba(var(--accent-rgb), 0.45);
}

.dark .swing-dock-bed {
  fill: rgba(var(--accent-rgb), 0.1);
  stroke: rgba(var(--accent-rgb), 0.38);
}

.dark .swing-dock-claw {
  filter: drop-shadow(0 0 3px rgba(var(--accent-rgb), 0.55));
}

.dark .swing-dock-claw path {
  stroke: url(#dockClawDark);
}

.dark .swing-dock-claw circle {
  fill: #f5edff;
  stroke: rgba(var(--accent-rgb), 0.8);
}

.dark .swing-dock-orbit circle {
  fill: #f5edff;
  stroke: rgba(var(--accent-rgb), 0.9);
}

.dark .swing-dock-burst {
  stroke: rgba(var(--accent-rgb), 0.85);
}

.dark .swing-dock.is-seated .swing-dock-claw {
  filter: drop-shadow(0 0 7px rgba(var(--accent-rgb), 0.85));
}

.dark .swing-dock.is-seated .swing-dock-aura {
  opacity: 0.95;
}

.dark .swing-dock.is-seated .swing-dock-field {
  stroke: rgba(var(--accent-rgb), 0.8);
}

.dark .swing-dock.is-seated .swing-dock-bed {
  fill: rgba(var(--accent-rgb), 0.2);
  stroke: rgba(var(--accent-rgb), 0.78);
}

.dark .swing-dock.is-seated {
  filter: drop-shadow(0 0 7px rgba(var(--accent-rgb), 0.7));
}

.dark .swing-volume.is-off .swing-capsule {
  filter: saturate(0.6) brightness(0.85);
  box-shadow:
    0 4px 16px rgba(34, 82, 156, 0.18),
    inset 0 0 0 1px rgba(255, 255, 255, 0.06);
}

.dark .swing-volume.is-off .swing-line {
  stroke: rgba(var(--accent-rgb), 0.32);
}

.dark .swing-volume.is-off .swing-dock-field {
  stroke: rgba(var(--accent-rgb), 0.32);
}

.dark .swing-volume.is-off .swing-dock-bed {
  fill: rgba(var(--accent-rgb), 0.07);
  stroke: rgba(var(--accent-rgb), 0.32);
}

.dark .swing-volume.is-off .swing-dock-claw path {
  opacity: 0.72;
}

.dark .swing-volume.is-off .swing-dock.is-seated {
  filter: drop-shadow(0 0 5px rgba(var(--accent-rgb), 0.5));
}

.dark .swing-volume.is-dragging .swing-line {
  stroke: rgba(var(--accent-rgb), 0.95);
}

/* 深色模式玻璃药丸：高光减淡、底部透出紫，液体换紫色 */
.dark .swing-capsule {
  background:
    radial-gradient(130% 55% at 50% -18%, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 60%),
    linear-gradient(90deg,
      rgba(255, 255, 255, 0.3) 0%,
      rgba(255, 255, 255, 0.06) 26%,
      rgba(255, 255, 255, 0) 46%,
      rgba(255, 255, 255, 0.14) 86%,
      rgba(255, 255, 255, 0.26) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(70, 144, 230, 0.12));
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow:
    0 4px 20px rgba(34, 82, 156, 0.35),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08),
    inset 0 -6px 10px rgba(var(--accent-rgb), 0.12);
}

.dark .swing-volume.is-dragging .swing-capsule {
  box-shadow:
    0 8px 30px rgba(34, 82, 156, 0.5),
    inset 0 0 0 1px rgba(255, 255, 255, 0.12),
    inset 0 -6px 10px rgba(var(--accent-rgb), 0.16);
}

.dark .swing-capsule::after {
  background: linear-gradient(0deg, var(--accent-start), var(--accent-mid) 40%, var(--accent-pink) 69%, var(--accent-end));
  box-shadow:
    inset 0 -4px 8px rgba(22, 70, 131, 0.4),
    0 0 10px rgba(var(--accent-rgb), 0.35);
}

/* 深色模式摆锤样式见上方 .dark .swing-* 规则 */



.yu, .nuo {
  display: inline-block;
  height: 140px;
  width: auto;
}

/* 书法笔画轮廓（内联路径数据）：细描边勾轮廓，
   描完后 fill-opacity 由透明渐显为实心（初始透明由 CSS 兜底，JS 逐帧驱动） */
.animated-svg path {
  fill-opacity: 0;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* 书法字沿用晨曦与星光的高对比色。 */
.yu path {
  fill: url(#yuGrad);
  stroke: url(#yuGrad);
}

.nuo path {
  fill: url(#nuoGrad);
  stroke: url(#nuoGrad);
}

.yu-stop-a {
  stop-color: var(--primary-color);
}

.yu-stop-b {
  stop-color: #c95aa8;
}

.nuo-stop-a {
  stop-color: #3f7fdc;
}

.nuo-stop-b {
  stop-color: #1f9bc8;
}

.dark .yu-stop-a {
  stop-color: var(--accent-mid);
}

.dark .yu-stop-b {
  stop-color: var(--accent-end);
}

.dark .nuo-stop-a {
  stop-color: #c2e0ff;
}

.dark .nuo-stop-b {
  stop-color: #b6f2ff;
}

.dark .yu,
.dark .nuo {
  filter: drop-shadow(0 2px 10px rgba(10, 8, 38, 0.55));
}

/* ---------- 卡片碎裂 ---------- */
.hero-card-slot {
  position: relative;
}

/* 玻璃底板：与主卡片同步的模糊/折射、内外投影与内缘高光，独立于正面的碎片运动 */
.hero-card-slot :deep(.card-ghost) {
  position: absolute;
  z-index: 2;
  border-radius: 36px;
  /* 带 backdrop-filter 的主卡片背景渐变会被合成两层（折射快照 + 自身背景），
     碎片层由「底板 + 克隆」两块构成，底板也需携带同一背景才能与主卡片材质一致 */
  background:
    radial-gradient(130% 120% at 12% 6%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0) 62%),
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.26) 0%,
      rgba(255, 255, 255, 0.07) 46%,
      rgba(255, 255, 255, 0.16) 100%
    );
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.85),
    inset 0 -1px 1px rgba(255, 255, 255, 0.24),
    inset 0 0 28px rgba(255, 255, 255, 0.1),
    0 30px 80px -18px rgba(31, 45, 61, 0.32),
    0 8px 24px rgba(31, 45, 61, 0.1);
  -webkit-backdrop-filter: blur(18px) saturate(190%);
  backdrop-filter: blur(18px) saturate(190%);
  backdrop-filter: blur(16px) saturate(190%) url(#lg-refract-hero);
  pointer-events: none;
  visibility: hidden;
}

/* 转动期间停用按原矩形裁切的 SVG 折射，保留随背板旋转的毛玻璃。 */
.hero-card-slot :deep(.card-ghost.is-turning) {
  -webkit-backdrop-filter: blur(18px) saturate(190%);
  backdrop-filter: blur(18px) saturate(190%);
}

/* 碎片离开后，斜面反光和内沿勾出透明背板的轮廓。 */
.card-ghost::before {
  content: '';
  position: absolute;
  inset: 9px;
  border-radius: inherit;
  border: 1px solid color-mix(in srgb, var(--primary-light) 52%, transparent);
  background: linear-gradient(125deg, transparent 24%, #fff3 44%, #fff1 50%, transparent 60%);
  opacity: var(--sheen, 0);
}

.dark .hero-card-slot :deep(.card-ghost) {
  background:
    radial-gradient(130% 120% at 14% 6%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 38%, rgba(255, 255, 255, 0) 64%),
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.13) 0%,
      rgba(255, 255, 255, 0.03) 46%,
      rgba(var(--accent-rgb), 0.09) 100%
    );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    inset 0 -1px 0 rgba(255, 255, 255, 0.08),
    inset 0 0 30px rgba(var(--accent-rgb), 0.09),
    0 32px 84px -18px rgba(0, 0, 0, 0.68),
    0 10px 26px rgba(0, 0, 0, 0.36);
}

.hero-card-slot :deep(.shatter-layer) {
  position: absolute;
  z-index: 3;
  pointer-events: none;
  visibility: hidden;
}

.hero-card-slot :deep(.shard) {
  position: absolute;
  inset: 0;
  will-change: transform, opacity;
  pointer-events: none;
}

/* 断面高光只描裂缝边，跟着碎片一起动 */
.hero-card-slot :deep(.shard-edges) {
  position: absolute;
  left: 0;
  top: 0;
  overflow: visible;
  pointer-events: none;
  opacity: 0;
}

.hero-card-slot :deep(.edge-glow) {
  fill: none;
  stroke: rgba(255, 255, 255, 0.34);
  stroke-width: 7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero-card-slot :deep(.edge-line) {
  fill: none;
  stroke: rgba(255, 255, 255, 0.92);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dark .hero-card-slot :deep(.edge-glow) {
  stroke: rgba(255, 255, 255, 0.2);
}

.dark .hero-card-slot :deep(.edge-line) {
  stroke: rgba(255, 255, 255, 0.7);
}

.hero-card-slot :deep(.hero-content.is-shard) {
  position: absolute;
  left: 0;
  top: 0;
  margin: 0;
  max-width: none;
  box-sizing: border-box;
  overflow: visible;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
}

/* 克隆体不重跑入场动画，逐帧由 syncShardContent 同步真实卡片的实时进度（此处为兜底终态） */
.hero-card-slot :deep(.hero-content.is-shard .fade-in-up) {
  animation: none;
  opacity: 1;
  transform: none;
}

@media (min-width: 769px) and (max-width: 968px) {
  .hero-card-slot :deep(.card-ghost) {
    border-radius: 28px;
    -webkit-backdrop-filter: blur(14px) saturate(170%);
    backdrop-filter: blur(14px) saturate(170%);
  }

  .hero-content {
    max-width: min(86vw, 720px);
    gap: 1.5rem;
    text-align: center;
    padding: 2.6rem 2rem;
    border-radius: 28px;
    /* 平板关闭 SVG 折射，退回轻量模糊，避免多实例滤镜拖慢帧率 */
    -webkit-backdrop-filter: blur(14px) saturate(170%);
    backdrop-filter: blur(14px) saturate(170%);
  }
  
  .hero-title {
    font-size: 2.5rem;
    align-items: center;
  }

  .hero-welcome {
    justify-content: center;
    gap: .5rem;
  }

  .welcome-mark { display: none; }
  .yu, .nuo { height: 116px; }

  .avatar {
    width: clamp(216px, 28vw, 250px);
    height: auto;
    aspect-ratio: 1;
  }

  .wave-canvas {
    width: 400px;
    height: 400px;
  }
}

@media (max-width: 768px) {
  .hero { min-height: var(--mobile-height); padding: .75rem 0 clamp(24px, 6svh, 60px); }
  .hero .container { min-width: 0; }
  .hero-content, .dark .hero-content {
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(30px, 4.5svh, 48px);
    max-width: 26rem;
    padding: clamp(33px, 5svh, 54px) 1rem 1.35rem;
    border-radius: 36px;
    text-align: center;
    background: transparent;
    border: 0;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    isolation: auto;
  }
  .hero-glass {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    background: var(--lens-tint);
    box-shadow: var(--lens-shadow);
    -webkit-backdrop-filter: var(--lens-blur);
    backdrop-filter: var(--lens-blur);
    backdrop-filter: blur(8px) saturate(175%) url(#lg-refract-card);
  }
  .hero-glass:not([data-glass-host]) {
    background: var(--lens-fill);
  }
  .hero-visual { grid-row: 1; }
  .avatar {
    width: clamp(128px, min(47vw, 22svh), 212px);
    height: auto;
    aspect-ratio: 1;
  }
  .wave-canvas { width: 170%; height: 170%; }
  .hero-title { font-size: 1.45rem; align-items: center; margin-bottom: .5rem; gap: .75rem; }
  .hero-welcome { justify-content: center; font-size: clamp(.9rem, 4vw, 1.1rem); }
  .welcome-mark { display: none; }
  .yu, .nuo { height: clamp(60px, min(22vw, 10svh), 92px); }
  .animated-svg path { fill-opacity: 1; }
  .fade-in-up { opacity: 1; transform: none; animation: none; }
  .hero-link { margin-top: 1rem; }
}
</style>
