document.addEventListener('DOMContentLoaded', () => {
    const stepItems = document.querySelectorAll('#flow li[data-step]');
    const diagramNodes = document.querySelectorAll('.diagram-node[data-step]');

    const detailStep = document.getElementById('detail-step');
    const detailLocation = document.getElementById('detail-location');
    const detailResponsible = document.getElementById('detail-responsible');
    const detailDescription = document.getElementById('detail-description');

    const stepData = {
        1: {
            title: 'GitHub Issueの作成',
            location: 'GitHub（リモートリポジトリ）',
            responsible: 'Aさん（開発者）',
            description: '課題や要件を整理するために、GitHub上でIssueを起票します。目的や完了条件を明確にしましょう。'
        },
        2: {
            title: 'Issueを元にブランチを作成',
            location: 'GitHub（リモートリポジトリ）',
            responsible: 'Aさん（開発者）',
            description: 'GitHub上でメインブランチから新しいブランチを作成し、Issue番号などを含む名前で分岐させます。'
        },
        3: {
            title: 'ブランチで作業',
            location: 'ローカルリポジトリ（開発者のPC）',
            responsible: 'Aさん（開発者）',
            description: 'リモートで作成したブランチをローカルにチェックアウトし、コード編集やテストを行います。変更の粒度を意識しておくと後のコミットが整理しやすくなります。'
        },
        4: {
            title: 'コミット',
            location: 'ローカルリポジトリ（開発者のPC）',
            responsible: 'Aさん（開発者）',
            description: '作業内容をステージングしたうえでコミットし、何を変更したか分かるメッセージを付与します。'
        },
        5: {
            title: 'Push',
            location: 'ローカル → GitHub',
            responsible: 'Aさん（開発者）',
            description: 'ローカルのブランチをGitHubにPushし、チームメンバーが変更を確認できるようにします。'
        },
        6: {
            title: 'マージリクエストの作成',
            location: 'GitHub（リモートリポジトリ）',
            responsible: 'Aさん（開発者）',
            description: 'Pushしたブランチを元にマージリクエスト（Pull Request）を作成し、背景や確認ポイントを記載します。'
        },
        7: {
            title: 'レビュー',
            location: 'GitHub（リモートリポジトリ）',
            responsible: 'Bさん & Cさん（レビュワー）',
            description: 'レビュワーが差分を確認し、改善点や問題があればコメントします。問題がなければ承認します。'
        },
        8: {
            title: 'マージ',
            location: 'GitHub（リモートリポジトリ）',
            responsible: 'Aさん（開発者）',
            description: '承認後にマージボタンを押してメインブランチへ統合し、必要に応じて削除ブランチの整理やデプロイ準備を行います。'
        }
    };

    const updateDetail = (stepNumber) => {
        const data = stepData[stepNumber];
        if (!data) {
            detailStep.textContent = '';
            detailLocation.textContent = '';
            detailResponsible.textContent = '';
            detailDescription.textContent = '手順を選択すると詳細が表示されます。';
            return;
        }

        detailStep.textContent = `${stepNumber}. ${data.title}`;
        detailLocation.textContent = `操作場所：${data.location}`;
        detailResponsible.textContent = `担当：${data.responsible}`;
        detailDescription.textContent = data.description;
    };

    const activateStep = (stepNumber) => {
        const safeStep = Math.min(Math.max(stepNumber, 1), stepItems.length);

        const applyState = (element, elementStep) => {
            if (elementStep < safeStep) {
                element.classList.add('completed');
                element.classList.remove('active');
            } else if (elementStep === safeStep) {
                element.classList.add('active');
                element.classList.remove('completed');
            } else {
                element.classList.remove('active', 'completed');
            }

            element.setAttribute('aria-current', elementStep === safeStep ? 'step' : 'false');
        };

        stepItems.forEach((item) => applyState(item, Number(item.dataset.step)));
        diagramNodes.forEach((node) => applyState(node, Number(node.dataset.step)));

        updateDetail(safeStep);
    };

    const bindInteraction = (elements) => {
        elements.forEach((element) => {
            const currentStep = Number(element.dataset.step);

            const trigger = () => activateStep(currentStep);

            element.addEventListener('click', trigger);
            element.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
                    event.preventDefault();
                    trigger();
                }
            });
        });
    };

    bindInteraction(stepItems);
    bindInteraction(diagramNodes);

    activateStep(1);
});