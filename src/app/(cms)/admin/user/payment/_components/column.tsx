'use client';
import { Checkbox } from '@radix-ui/react-checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Copy, Heart, MoreHorizontal } from 'lucide-react';
import moment from 'moment';

import { Button } from '@/components/ui/button';
import { StatusEnum } from '@/constants';
import { useMyToast } from '@/hooks';
import { useCmsPayment } from '@/hooks/cms/useCmsPayment';
import cmsServices from '@/services/cms';

export type PaymentColumn = {
  _id: string;
  createdAt: string;
  referenceId: string;
  message: string;
  status: string;
};

export const paymentColumn: ColumnDef<PaymentColumn>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: true,
  },
  {
    accessorKey: '_id',
    header: () => <div className='hidden'>_id</div>,
    cell: ({ row }) => <div className='capitalize hidden'>{row.getValue('_id')}</div>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <div className='capitalize'>
        {row.getValue('status') === StatusEnum.SUCCESS ? (
          <span className='flex text-green-500'>success</span>
        ) : row.getValue('status') === StatusEnum.FAILED ? (
          <span className='flex text-red-500'>failed</span>
        ) : (
          <span className='flex text-yellow-600'>pending</span>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'message',
    header: ({ column }) => {
      return (
        <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          message
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className='lowercase'>{row.getValue('message')}</div>,
  },
  {
    accessorKey: 'user',
    header: () => <div>user</div>,
    cell: ({ row }) => {
      const { successToast } = useMyToast();

      return (
        <div className='flex gap-2 items-center'>
          <Copy
            size={18}
            onClick={() => {
              navigator.clipboard.writeText(row.getValue('user') as string);
              successToast('Copied to clipboard');
            }}
          />
          <span> {(row.getValue('user') as string).substring(20)}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'referenceId',
    header: () => <div className='text-right'>referenceId</div>,
    cell: ({ row }) => {
      return <div className='text-right font-medium'>{row.getValue('referenceId')}</div>;
    },
  },
  {
    accessorKey: 'createdAt',
    header: () => <div className='text-right'>Created At</div>,
    cell: ({ row }) => {
      return (
        <div className='text-right font-medium'>{moment(row.getValue('createdAt')).format('YYYY-MM-DD HH:mm')}</div>
      );
    },
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => {
      const { updatePayment } = useCmsPayment();
      const { successToast } = useMyToast();

      const handlePayment = (status: string) => {
        updatePayment({ paymentId: row.getValue('_id'), status });
      };

      const sendThankYouMessage = async () => {
        await cmsServices.sendMessage({
          user: row.getValue('user'),
          title: '訂閱成功！',
          message: '感謝你支持訂閱 DSE00+，讓 DSE00 繼續開發，祝你DSE旗開得「星」！🏆',
        });

        successToast('已發送');
      };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='ghost' className='h-8 w-8 p-0'>
              <span className='sr-only'>Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end' className='bg-white p-4 shadow-lg grid gap-2 z-50 rounded-sm'>
            <DropdownMenuItem className='cursor-pointer' onClick={() => handlePayment(StatusEnum.SUCCESS)}>
              Approve
            </DropdownMenuItem>
            <DropdownMenuItem className='cursor-pointer' onClick={() => handlePayment(StatusEnum.FAILED)}>
              Reject
            </DropdownMenuItem>
            <DropdownMenuItem className='cursor-pointer' onClick={() => handlePayment(StatusEnum.PENDING)}>
              Pending
            </DropdownMenuItem>
            <DropdownMenuItem className='cursor-pointer flex gap-2 items-center' onClick={sendThankYouMessage}>
              Thank you <Heart size={14} fill='red' />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
