export const LOCALES = {
  en: {
    pageTitle: 'Zen Labs — Money Manifesto',
    navLabel: 'Manifesto sections',
    langLabel: 'Language',
    nav: {
      realizations: 'Realizations',
      moneyMaking: 'Money Making',
      moneyControl: 'Money Control',
    },
    hero: {
      ariaLabel: 'Manifesto introduction',
      eyebrow: 'ZEN LABS / THE MONEY CYCLE',
      title: 'Money is a test of mind and heart',
      subtitle:
        'Money itself has no meaning. We give it meaning. Learn to keep the wheel turning Realizations, Money Making, and Money Control',
      primaryCta: 'Begin reading',
      secondaryCta: 'The three parts',
      cycleAriaLabel: 'Interactive money cycle',
      centerTitle: 'Middle Way',
      centerSub: 'EQUILIBRIUM',
      readPartPrefix: 'Read part',
    },
    cycleNodes: [
      {
        index: '01',
        label: 'Realizations',
        sub: '',
        href: '#realizations',
        pos: 'cycle-node--top',
      },
      {
        index: '02',
        label: 'Money Making',
        sub: '',
        href: '#money-making',
        pos: 'cycle-node--right',
      },
      {
        index: '03',
        label: 'Money Control',
        sub: '',
        href: '#money-control',
        pos: 'cycle-node--left',
      },
    ],
    overview: {
      ariaLabel: 'Money nourishes Life',
      headline: 'Money nourishes Life',
      smilesAriaLabel: 'Swipeable gallery of smiling people',
    },
    smiles: [
      {
        id: 'kids',
        file: 'kids.jpg',
        label: 'Children',
        caption: 'Food, safety, and room to grow.',
        alt: 'Vietnamese children laughing warmly outdoors at golden hour',
      },
      {
        id: 'parents',
        file: 'parents.jpg',
        label: 'Parents',
        caption: 'Rest, care, and quiet peace of mind.',
        alt: 'Older Vietnamese parents smiling together over warm tea',
      },
      {
        id: 'friends',
        file: 'friends.jpg',
        label: 'Friends',
        caption: 'Shared tables and unhurried time.',
        alt: 'Close friends laughing around a warm evening table',
      },
      {
        id: 'countrymen',
        file: 'countrymen.jpg',
        label: 'Countrymen',
        caption: 'Dignity and warmth across the community.',
        alt: 'Neighbors sharing warm smiles in a sunlit Vietnamese market alley',
      },
      {
        id: 'humanity',
        file: 'humanity.jpg',
        label: 'Humanity',
        caption: 'Resources circulating to nourish life.',
        alt: 'Diverse people of different ages smiling warmly together at dusk',
      },
    ],
    cycleSteps: [
      {
        index: '01',
        title: 'Realizations',
        sub: '',
        href: '#realizations',
        summary: 'See the three tests: Greed, Anger & Shame, Delusion.',
      },
      {
        index: '02',
        title: 'Money Making',
        sub: '',
        href: '#money-making',
        summary: 'Build inflow to sustain life and test value creation.',
      },
      {
        index: '03',
        title: 'Money Control',
        sub: '',
        href: '#money-control',
        summary: 'Meet outflow with structure, resilience, and composure.',
      },
    ],
    realizations: {
      label: '01 / REALIZATIONS',
      title: 'Resistance reveals a broken flow.',
      flowAriaLabel: 'Broken flow of money',
      flowPoles: ['Locking tight', 'Drifting', 'Burning out'],
      stuckTags: [
        'Tired of earning',
        'Ashamed of wealth',
        'Resentful giving',
        'Uncontrolled spending',
        'Never enough',
      ],
      quote:
        'Money rarely creates the problem. It amplifies what is unsteady inside us.',
      expandHint: 'Tap to reflect',
      testsAriaLabel: 'Three tests of mind',
    },
    mindTests: [
      {
        id: 'greed',
        index: '01 / GREED',
        title: 'Money arriving too fast',
        short: 'Ego swells; limits fade.',
        body: 'When results outpace our normal rhythm, the ego swells. We want more and faster, and gradually lose both limits and clarity.',
        alt: 'Minimalist sumi-ink illustration of a dark ceramic vessel overflowing with a rising wave of ink and gold flecks',
      },
      {
        id: 'anger',
        index: '02 / ANGER & SHAME',
        title: 'Losing money',
        short: 'Blame, bitterness, or avoidance.',
        body: 'When money leaves our hands unexpectedly, the natural reflex is bitterness, blaming others, self-reproach, or avoiding the loss.',
        alt: 'Minimalist sumi-ink illustration of a fractured dark ceramic tea bowl with a faint gold crack line',
      },
      {
        id: 'delusion',
        index: '03 / DELUSION',
        title: 'The lesson for next time',
        short: 'Surface tweaks repeat the loop.',
        body: 'If after every fall we only swap surface tactics or retreat in fear from the game, we keep repeating the exact same impasses.',
        alt: 'Minimalist sumi-ink illustration of a misty circular spiral repeating inside a dark water mirror',
      },
    ],
    flow: {
      ariaLabel: 'Inflow and outflow of money',
      tablistLabel: 'Switch between money making and money control',
      inflow: {
        tab: '02 / Money Making',
        title: 'Inflow must happen.',
        lead: 'Without inflow, we lack the resources to sustain life—and the mirror to see how greed and value creation operate.',
        items: [
          {
            id: 'value-creation',
            label: '01 / VALUE CREATION',
            value: 'Skill turned into real contribution',
            detail:
              'Money coming in is the real-world arena where our capacity to create genuine value is tested.',
          },
          {
            id: 'sustaining-life',
            label: '02 / SUSTAINING LIFE',
            value: 'Resources for family and freedom',
            detail:
              'Inflow builds the foundation for food, shelter, freedom, happiness, and caring for those around us.',
          },
          {
            id: 'observing-greed',
            label: '03 / OBSERVING GREED',
            value: 'Clarity when gains arrive fast',
            detail:
              'Avoiding earning removes the exact mirror that shows where the ego begins to swell.',
          },
          {
            id: 'deliberate-limits',
            label: '04 / DELIBERATE LIMITS',
            value: 'Sustainable pace while thriving',
            detail:
              'Returning with deeper clarity lets us earn sustainably and set honest limits while conditions are favorable.',
          },
        ],
      },
      outflow: {
        tab: '03 / Money Control',
        title: 'Outflow must happen.',
        lead: 'At the exact moment money departs, our management structure, resilience, and emotional composure show most clearly.',
        items: [
          {
            id: 'spending',
            label: '01 / SPENDING',
            value: 'Daily clarity over impulse',
            detail:
              'Everyday spending reveals whether we direct our money with awareness or drift into habit.',
          },
          {
            id: 'investing',
            label: '02 / INVESTING',
            value: 'Endurance under uncertainty',
            detail:
              'Putting resources at risk tests our structure, patience, and preparation before outcomes arrive.',
          },
          {
            id: 'giving',
            label: '03 / GIVING',
            value: 'Generosity without resentment',
            detail:
              'True giving flows cleanly without hidden expectations or lingering bitterness.',
          },
          {
            id: 'loss',
            label: '04 / LOSS',
            value: 'Emotional composure at impact',
            detail:
              'From the collision of making and losing money, a new realization emerges to begin the next cycle steadier.',
          },
        ],
      },
    },
    closing: {
      label: 'CLOSING',
      title: 'Keep the cycle turning',
      body: 'Enlightenment with money is the ability to keep Realizations, Money Making, and Money Control in motion while holding the Middle Way. By walking through the trials of making and losing money, we face our weaknesses honestly, understand our cyclical relationship with money, and find concrete ways to mend what was broken.',
      returnLabel: 'Return to the cycle',
    },
  },
  vi: {
    pageTitle: 'Zen Labs — Tiền rất Ý Nghĩa',
    navLabel: 'Các phần chính',
    langLabel: 'Ngôn ngữ',
    nav: {
      realizations: 'Giác Ngộ',
      moneyMaking: 'Tiền Vào',
      moneyControl: 'Tiền Đi',
    },
    hero: {
      ariaLabel: 'Giới thiệu bản tuyên ngôn',
      eyebrow: 'ZEN LABS / VÒNG TUẦN HOÀN CỦA TIỀN',
      title: 'Tiền là phép thử Tâm Trí.',
      subtitle:
        'Tiền tự nó không mang ý nghĩa gì. Ý nghĩa của tiền do chính chúng ta gán vào. Giác ngộ về tiền là khả năng tiếp tục quay vòng tuần hoàn này liên tục',
      primaryCta: 'Bắt đầu đọc',
      secondaryCta: 'Ba phần chính',
      cycleAriaLabel: 'Vòng tuần hoàn tương tác của tiền',
      centerTitle: 'Tâm Trung Đạo',
      centerSub: 'CÂN BẰNG',
      readPartPrefix: 'Đọc phần',
    },
    cycleNodes: [
      {
        index: '01',
        label: 'Giác Ngộ',
        sub: '',
        href: '#realizations',
        pos: 'cycle-node--top',
      },
      {
        index: '02',
        label: 'Tiền Vào',
        sub: '',
        href: '#money-making',
        pos: 'cycle-node--right',
      },
      {
        index: '03',
        label: 'Tiền Đi',
        sub: '',
        href: '#money-control',
        pos: 'cycle-node--left',
      },
    ],
    overview: {
      ariaLabel: 'Tiền nuôi dưỡng Cuộc sống',
      headline: 'Tiền nuôi dưỡng Cuộc sống',
      smilesAriaLabel: 'Bộ ảnh có thể vuốt ngang về những nụ cười',
    },
    smiles: [
      {
        id: 'kids',
        file: 'kids.jpg',
        label: 'Con cái',
        caption: 'Cơm ăn áo mặc và không gian lớn lên.',
        alt: 'Trẻ em Việt Nam cười rạng rỡ ngoài trời trong nắng chiều',
      },
      {
        id: 'parents',
        file: 'parents.jpg',
        label: 'Bố mẹ',
        caption: 'Sự an yên, chăm sóc và nghỉ ngơi.',
        alt: 'Cha mẹ lớn tuổi mỉm cười bình yên bên chén trà ấm',
      },
      {
        id: 'friends',
        file: 'friends.jpg',
        label: 'Bạn bè',
        caption: 'Những bữa ăn chung và thời gian trọn vẹn.',
        alt: 'Nhóm bạn thân cười vui vẻ quanh bàn ăn tối ấm áp',
      },
      {
        id: 'countrymen',
        file: 'countrymen.jpg',
        label: 'Đồng bào',
        caption: 'Sự tử tế và hơi ấm trong cộng đồng.',
        alt: 'Hàng xóm và người bán hàng mỉm cười trong con hẻm buổi chiều',
      },
      {
        id: 'humanity',
        file: 'humanity.jpg',
        label: 'Nhân loại',
        caption: 'Tài nguyên luân chuyển để nuôi dưỡng sự sống.',
        alt: 'Nhiều người ở các lứa tuổi và nền văn hóa khác nhau mỉm cười bên nhau',
      },
    ],
    cycleSteps: [
      {
        index: '01',
        title: 'Giác Ngộ',
        sub: '',
        href: '#realizations',
        summary: 'Nhìn thẳng vào ba phép thử Tham, Sân, Si trước được và mất.',
      },
      {
        index: '02',
        title: 'Tiền Vào',
        sub: '',
        href: '#money-making',
        summary: 'Tạo tài nguyên nuôi sống mình và quan sát năng lực tạo giá trị.',
      },
      {
        index: '03',
        title: 'Tiền Đi',
        sub: '',
        href: '#money-control',
        summary: 'Để cấu trúc quản lý, sức chịu đựng và bản lĩnh cảm xúc lộ rõ.',
      },
    ],
    realizations: {
      label: '01 / GIÁC NGỘ',
      title: 'Kháng cự làm đứt dòng chảy.',
      flowAriaLabel: 'Dòng chảy bị đứt gãy với tiền',
      flowPoles: ['Khóa chặt', 'Buông trôi', 'Kiệt sức'],
      stuckTags: [
        'Chán kiếm tiền',
        'Xấu hổ khi giàu',
        'Cho đi rồi ấm ức',
        'Chi tiêu mất kiểm soát',
        'Kiếm mãi không đủ',
      ],
      quote:
        'Tiền hiếm khi tự gây ra vấn đề. Tiền khuếch đại phần chưa vững ở bên trong ta.',
      expandHint: 'Chạm để suy ngẫm',
      testsAriaLabel: 'Ba phép thử Tâm',
    },
    mindTests: [
      {
        id: 'greed',
        index: '01 / THAM',
        title: 'Tiền đến quá nhanh',
        short: 'Cái tôi phình to, mất giới hạn.',
        body: 'Khi kết quả vượt xa nhịp độ bình thường, cái tôi dễ phình to. Ta muốn kiếm nhiều hơn nữa, nhanh hơn nữa, và dần đánh mất giới hạn lẫn sự tỉnh táo.',
        alt: 'Tranh thủy mặc tối giản vẽ chiếc bình gốm tối màu tràn trào sóng mực trắng và bụi vàng',
      },
      {
        id: 'anger',
        index: '02 / SÂN',
        title: 'Mất tiền',
        short: 'Cay cú, đổ lỗi hoặc né tránh.',
        body: 'Khi tiền rời khỏi tay ngoài ý muốn, phản xạ tự nhiên thường là cay cú, đổ lỗi cho người khác, tự trách mình hoặc né tránh nhìn thẳng vào thiệt hại.',
        alt: 'Tranh thủy mặc tối giản vẽ chén trà gốm nứt với vết rạn ánh vàng mảnh trên nền mực đen',
      },
      {
        id: 'delusion',
        index: '03 / SI',
        title: 'Bài học cho lần sau',
        short: 'Đổi mẹo bên ngoài, lặp lại bế tắc.',
        body: 'Nếu sau mỗi lần vấp ngã, ta chỉ đổi vài mẹo bên ngoài hoặc sợ hãi rút lui khỏi cuộc chơi, ta sẽ tiếp tục lặp lại đúng những bế tắc cũ.',
        alt: 'Tranh thủy mặc tối giản vẽ vòng xoáy mực mờ lặp lại trong mặt nước tĩnh tối màu',
      },
    ],
    flow: {
      ariaLabel: 'Vòng chảy Tiền Vào và Tiền Đi',
      tablistLabel: 'Chuyển đổi giữa Tiền Vào và Tiền Đi',
      inflow: {
        tab: '02 / Tiền Vào',
        title: 'Tiền Vào là việc phải xảy ra.',
        lead: 'Không có dòng vào, ta thiếu tài nguyên nuôi sống mình—và thiếu bối cảnh thực tế để quan sát lòng tham cùng năng lực tạo giá trị.',
        items: [
          {
            id: 'value-creation',
            label: '01 / TẠO GIÁ TRỊ',
            value: 'Năng lực hóa thành đóng góp thật',
            detail:
              'Tiền vào là bối cảnh thực tế để quan sát năng lực tạo giá trị của mình vận hành ra sao.',
          },
          {
            id: 'sustaining-life',
            label: '02 / NUÔI DƯỠNG',
            value: 'Tài nguyên cho gia đình và tự do',
            detail:
              'Dòng vào mang lại cơm ăn áo mặc, mở ra tự do, hạnh phúc và khả năng chăm lo cho những người xung quanh.',
          },
          {
            id: 'observing-greed',
            label: '03 / QUAN SÁT LÒNG THAM',
            value: 'Tỉnh táo khi tiền đến quá nhanh',
            detail:
              'Né tránh kiếm tiền khiến ta mất đi tấm gương soi rõ thời điểm cái tôi bắt đầu phình to.',
          },
          {
            id: 'deliberate-limits',
            label: '04 / ĐẶT GIỚI HẠN',
            value: 'Nhịp độ bền vững lúc thuận lợi',
            detail:
              'Quay lại với tầng hiểu biết mới giúp ta kiếm tiền bền vững hơn và biết đặt giới hạn cho chính mình.',
          },
        ],
      },
      outflow: {
        tab: '03 / Tiền Đi',
        title: 'Tiền Đi là việc phải xảy ra.',
        lead: 'Đúng vào lúc tiền đi, cấu trúc quản lý, sức chịu đựng và bản lĩnh cảm xúc của ta mới lộ ra rõ nhất.',
        items: [
          {
            id: 'spending',
            label: '01 / CHI TIÊU',
            value: 'Tỉnh táo thay vì bốc đồng',
            detail:
              'Chi tiêu hằng ngày phản chiếu trực tiếp sự tỉnh táo hay mất kiểm soát trong dòng tiền của ta.',
          },
          {
            id: 'investing',
            label: '02 / ĐẦU TƯ',
            value: 'Sức chịu đựng trước bất định',
            detail:
              'Tiền đi qua đầu tư bộc lộ rõ cấu trúc quản lý và sự chuẩn bị của ta trước khi biến động xảy ra.',
          },
          {
            id: 'giving',
            label: '03 / CHO ĐI',
            value: 'Rộng lượng không ấm ức',
            detail:
              'Cho đi trong tỉnh thức giữ cho dòng chảy thông suốt mà không sinh ra oán trách hay hối tiếc.',
          },
          {
            id: 'loss',
            label: '04 / MẤT MÁT',
            value: 'Bản lĩnh cảm xúc khi va chạm',
            detail:
              'Từ sự va chạm giữa Tiền Vào và Tiền Đi, một Giác Ngộ mới xuất hiện để bắt đầu chu kỳ vững vàng hơn.',
          },
        ],
      },
    },
    closing: {
      label: 'KẾT',
      title: 'Tiếp tục vòng tuần hoàn',
      body: 'Thông qua hành trình đi qua những thử thách của kiếm tiền và mất tiền, chúng ta có thể nhìn thẳng vào điểm yếu của chính mình, hiểu rõ mối quan hệ tuần hoàn giữa con người và tiền, và tìm ra những cách cụ thể để hàn gắn một mối quan hệ đã đứt gãy.',
      returnLabel: 'Quay lại vòng tuần hoàn',
    },
  },
}
