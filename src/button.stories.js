export default { title: 'Fixture/Button' };

export const Primary = {
  render: () => {
    const button = document.createElement('button');
    button.textContent = 'DeployNest Storybook fixture';
    return button;
  },
};
