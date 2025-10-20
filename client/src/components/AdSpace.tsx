interface AdSpaceProps {
  type: 'horizontal' | 'vertical' | 'square';
  className?: string;
}

const AdSpace = ({ type, className = '' }: AdSpaceProps) => {
  const dimensions = {
    horizontal: 'h-24 md:h-32',
    vertical: 'h-[600px]',
    square: 'h-64'
  };

  return (
    <div className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center ${dimensions[type]} ${className}`}>
      <div className="text-center">
        <p className="text-gray-500 text-sm font-medium">Advertisement</p>
        <p className="text-gray-400 text-xs mt-1">Sponsor Space Available</p>
      </div>
    </div>
  );
};

export default AdSpace;
